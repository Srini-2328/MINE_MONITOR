// Real-time alerts generator derived from RTDB truck telemetry.
// This does NOT write back to Firebase; it computes alerts on the frontend.

import { subscribeToAllTrucksNormalized } from './trucksRealtimeNormalizedService.js';

function safeNumber(v) {
  if (v == null || v === '') return null;
  const n = typeof v === 'string' ? Number(v) : v;
  return Number.isFinite(n) ? n : null;
}

function secondsAgoFromTimestamp(timestamp) {
  const ts = safeNumber(timestamp);
  if (ts == null) return null;

  // Heuristic: seconds vs milliseconds
  const isSeconds = ts < 10_000_000_000;
  const ms = isSeconds ? ts * 1000 : ts;
  const ageMs = Date.now() - ms;
  return ageMs / 1000;
}

function buildAlert({ id, severity, type, truckId, truckNumber, message, createdAt }) {
  return {
    id,
    severity,
    type,
    truckId,
    truckNumber,
    message,
    createdAt,
  };
}

/**
 * Subscribe to realtime derived alerts.
 * @param {(alerts: Array<object>, context: object) => void} onData
 * @param {(err:any)=>void} onError
 */
export function subscribeToDerivedAlerts(onData, onError) {
  // We keep last alert ids to avoid spamming duplicates.
  let lastEmittedKeySet = new Set();

  return subscribeToAllTrucksNormalized(
    (trucks) => {
      const nowIso = new Date().toISOString();
      const nextAlerts = [];
      const keySet = new Set();

      for (const t of trucks) {
        const truckNumber = t.vehicleNumber;
        const truckId = t.id;

        // Offline / no location update
        const ageSeconds = secondsAgoFromTimestamp(t.timestamp);

        // Offline if timestamp older than 20s OR missing
        if (ageSeconds == null || ageSeconds > 20) {
          const key = `offline:${truckId}`;
          keySet.add(key);
          if (!lastEmittedKeySet.has(key)) {
            nextAlerts.push(
              buildAlert({
                id: key,
                severity: 'high',
                type: 'Truck offline',
                truckId,
                truckNumber,
                message: `No telemetry update for ${ageSeconds == null ? 'unknown time' : `${Math.floor(ageSeconds)}s`}.`,
                createdAt: nowIso,
              })
            );
          }
          continue;
        }

        // No location update (coordinates missing)
        if (t.gpsLatitude == null || t.gpsLongitude == null) {
          const key = `no_location:${truckId}`;
          keySet.add(key);
          if (!lastEmittedKeySet.has(key)) {
            nextAlerts.push(
              buildAlert({
                id: key,
                severity: 'medium',
                type: 'No location update',
                truckId,
                truckNumber,
                message: 'Latitude/longitude missing in the latest telemetry.',
                createdAt: nowIso,
              })
            );
          }
        }

        // Driver absent
        // Requirement is ambiguous; we assume driver_attendance === 'ABSENT'/'absent' or false.
        const attendance = t.driverAttendance;
        const attendanceStr = typeof attendance === 'string' ? attendance.toUpperCase() : '';
        const isAbsent =
          attendance === false ||
          attendanceStr === 'ABSENT' ||
          attendanceStr === 'OFF' ||
          attendanceStr === 'NO';

        if (isAbsent) {
          const key = `driver_absent:${truckId}`;
          keySet.add(key);
          if (!lastEmittedKeySet.has(key)) {
            nextAlerts.push(
              buildAlert({
                id: key,
                severity: 'medium',
                type: 'Driver absent',
                truckId,
                truckNumber,
                message: 'Driver attendance indicates absent.',
                createdAt: nowIso,
              })
            );
          }
        }

        // Overload condition
        // Requirement is ambiguous; we use a threshold (e.g., 90 tons) and allow value adjustment here.
        const overloadThresholdTons = 90;
        const loadCell = safeNumber(t.loadWeight);
        if (loadCell != null && loadCell > overloadThresholdTons) {
          const key = `overload:${truckId}`;
          keySet.add(key);
          if (!lastEmittedKeySet.has(key)) {
            nextAlerts.push(
              buildAlert({
                id: key,
                severity: 'high',
                type: 'Overload condition',
                truckId,
                truckNumber,
                message: `Load cell weight ${loadCell} tons exceeds ${overloadThresholdTons} tons.`,
                createdAt: nowIso,
              })
            );
          }
        }

        // Unauthorized movement
        // Heuristic: if status is travelling but GPS is missing OR status does not match last known? We can only derive from single snapshot.
        // So we mark unauthorized if travelling AND loadWeight is 0 tons (likely moving without load).
        const travelling = t.status === 'travelling';
        const loadWeightNum = safeNumber(t.load_cell_weight);
        if (travelling && (loadWeightNum == null ? false : loadWeightNum <= 0.0001)) {
          const key = `unauthorized_move:${truckId}`;
          keySet.add(key);
          if (!lastEmittedKeySet.has(key)) {
            nextAlerts.push(
              buildAlert({
                id: key,
                severity: 'low',
                type: 'Unauthorized movement',
                truckId,
                truckNumber,
                message: 'Truck is travelling with zero/invalid load weight (possible unauthorized movement).',
                createdAt: nowIso,
              })
            );
          }
        }
      }

      // Emit only when there are any new alerts; but also provide full current set.
      // We choose to show current computed alerts by keySet intersection.
      const mergedAlerts = nextAlerts.length ? nextAlerts : [];

      // Update emitted key set to prevent duplicate notifications.
      lastEmittedKeySet = keySet;

      onData(mergedAlerts.length ? mergedAlerts : [], { trucksCount: trucks.length });
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export function severityBadgeClasses(severity) {
  const s = (severity || '').toLowerCase();
  if (s === 'high') return 'bg-red-500/20 text-red-300 border border-red-500/30';
  if (s === 'medium') return 'bg-amber-500/20 text-amber-200 border border-amber-500/30';
  return 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30';
}

