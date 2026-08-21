// Normalized realtime truck subscription for dashboards/alerts/analytics.
// Uses Firebase Realtime Database path: vehicles/{vehicleId}

import { getDatabase, ref, onValue } from 'firebase/database';
import { app } from '../firebase/firebaseConfig.js';

const db = getDatabase(app);
const ROOT = 'trucks';

function safeString(v) {
  return typeof v === 'string' ? v : v == null ? '' : String(v);
}

function normalizeStatus(truck) {
  // Primary: status field (ESP32 recommended)
  const rawStatus = safeString(truck?.status).toUpperCase();
  if (rawStatus === 'LOADING') return 'loading';
  if (rawStatus === 'RESTING') return 'resting';
  if (rawStatus === 'TRAVELLING') return 'travelling';

  // Fallback: location field legacy semantics
  const loc = safeString(truck?.location).toUpperCase();
  if (loc === 'IN_TRANSIT') return 'travelling';
  if (loc === 'UNLOAD_ZONE') return 'loading';
  if (loc === 'PIT_ZONE') return 'resting';

  // Fallback: authorize legacy
  if (rawStatus === 'AUTHORIZED') return 'travelling';

  return 'resting';
}

function normalizeLoadWeight(truck) {
  const loadCell = truck?.load_cell_weight;
  const weight = truck?.weight;
  const value = loadCell ?? weight;
  const num = value == null || value === '' ? 0 : Number(value);
  return Number.isFinite(num) ? `${num} tons` : '0 tons';
}

function normalizeGps(truck) {
  const lat = truck?.latitude;
  const lon = truck?.longitude;
  const nLat = lat == null || lat === '' ? null : Number(lat);
  const nLon = lon == null || lon === '' ? null : Number(lon);
  const ok = nLat != null && nLon != null && Number.isFinite(nLat) && Number.isFinite(nLon);
  return {
    latitude: ok ? nLat : null,
    longitude: ok ? nLon : null,
    gpsRoute: ok ? `${nLat}, ${nLon}` : '—',
  };
}

function normalizeTimestamp(truck) {
  const ts = truck?.timestamp;
  if (ts == null || ts === '') return null;
  const n = typeof ts === 'string' ? Number(ts) : ts;
  return Number.isFinite(n) ? n : null;
}

function toTruck(vehicleId, vehicle) {
  const v = vehicle || {};
  const status = normalizeStatus(v);
  const { latitude, longitude, gpsRoute } = normalizeGps(v);
  const timestamp = normalizeTimestamp(v);

  return {
    id: vehicleId,
    truckId: vehicleId,

    vehicleNumber: safeString(v.vehicleNumber) || safeString(v.vehicle_number) || vehicleId,

    driverName: safeString(v.driverName) || 'Driver',
    driverPhoto:
      safeString(v.driverPhoto) ||
      safeString(v.driver_photo) ||
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    mobileNumber: safeString(v.driverMobile) || 'N/A',

    // Required (normalize to the new schema keys)
    driverAttendance: v.driverAttendance,
    gpsLatitude: v.gpsLatitude ?? latitude,
    gpsLongitude: v.gpsLongitude ?? longitude,
    status,
    currentLocation: v.currentLocation ?? safeString(v.location) ?? '',
    destination: safeString(v.destination) || safeString(v.currentLocation) || '—',
    timestamp,

    // Required trip counts
    dailyTripCount: v.dailyTripCount ?? 0,
    weeklyTripCount: v.weeklyTripCount ?? 0,
    monthlyTripCount: v.monthlyTripCount ?? 0,
    totalTripCount: v.totalTripCount ?? 0,

    // Keep weights as pass-through if present
    loadWeight: v.loadWeight ?? normalizeLoadWeight(v),

    // Keep identifiers
    truckId: vehicleId,

    // UI-derived
    gpsRoute,
    // (no legacy keys are emitted)

    // Optional placeholders (derived-only; does not overwrite real fields)
    tripsPerMonth: v.tripsPerMonth ?? v.monthlyTripCount ?? 0,
    contractDays: v.contractDays ?? v.contractRemainingDays ?? 0,
    maintenanceCount: v.maintenanceCount ?? 0,
    lastMaintenanceDate: v.lastMaintenanceDate ?? '—',
  };
}

/**
 * Subscribe to all trucks in realtime.
 * @param {(trucks: Array<object>) => void} onData
 * @param {(err: any) => void} onError
 */
export function subscribeToAllTrucksNormalized(onData, onError) {
  const rootRef = ref(db, ROOT);

  return onValue(
    rootRef,
    (snapshot) => {
      const data = snapshot.val() || {};
      const trucks = Object.entries(data).map(([vehicleId, vehicleObj]) =>
        toTruck(vehicleId, vehicleObj)
      );
      onData(trucks);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

