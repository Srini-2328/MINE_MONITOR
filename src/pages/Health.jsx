import React, { useMemo } from 'react';
import Panel from '../components/ui/Panel';
import { useTrucksRealtimeNormalized } from '../hooks/useTrucksRealtimeNormalized';
import { secondsAgoFromTimestamp, safeTimestampToLocale } from '../utils/time';
import LiveIndicator from '../components/ui/LiveIndicator';
import StatusBadge from '../components/ui/StatusBadge';
import EmptyState from '../components/ui/EmptyState';
import PageShell from '../components/ui/PageShell';

export default function Health() {
  const { trucks, loading, error } = useTrucksRealtimeNormalized();

  const rows = useMemo(() => {
    const list = (trucks || []).map((t) => {
      const ageSeconds = secondsAgoFromTimestamp(t.timestamp);
      const online = ageSeconds != null ? ageSeconds <= 20 : false;
      const lastHeartbeat = safeTimestampToLocale(t.timestamp);

      // Signal health heuristic (if RTDB provides RSSI/SIGNAL use it, else show N/A)
      const signalRaw = t.signal_strength ?? t.rssi ?? t.signal ?? null;
      const signalNum = signalRaw == null ? null : Number(signalRaw);
      const signalOk = signalNum == null ? null : signalNum >= -70;

      const signalBadge =
        signalNum == null
          ? { text: 'N/A', cls: 'bg-slate-500/10 text-slate-300 border border-slate-700/50' }
          : signalOk
            ? { text: 'Good', cls: 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30' }
            : { text: 'Weak', cls: 'bg-amber-500/20 text-amber-200 border border-amber-500/30' };

      return {
        id: t.id,
        vehicleNumber: t.vehicleNumber || t.truckId,
        online,
        ageSeconds,
        lastHeartbeat,
        lastFirebaseUpdate: lastHeartbeat,
        signalBadge,
      };
    });

    // sort offline first
    list.sort(
      (a, b) => Number(a.online) - Number(b.online) || (a.ageSeconds ?? 999) - (b.ageSeconds ?? 999)
    );

    return list;
  }, [trucks]);

  const live = !loading && rows.some((r) => r.online);

  if (loading) {
    return (
      <PageShell
        title="ESP32 Health Monitoring"
        subtitle="Online/offline + heartbeat freshness"
        right={<LiveIndicator live={false} labelLive="LIVE" label="Syncing..." />}
      >
        <Panel className="p-6 animate-pulse">
          <div className="h-6 w-1/3 bg-slate-700/70 rounded mb-4" />
          <div className="h-4 w-2/3 bg-slate-700/70 rounded" />
        </Panel>
      </PageShell>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-red-400 bg-slate-800/50 border border-red-500/30 rounded-2xl p-6">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <PageShell
      title="ESP32 Health Monitoring"
      subtitle="Online/offline + heartbeat freshness"
      right={<LiveIndicator live={live} labelLive="LIVE" label={live ? 'Active' : 'Idle'} />}
    >
      <Panel className="p-4 md:p-6">
        {rows.length === 0 ? (
          <div className="py-6">
            <EmptyState title="No telemetry data" subtitle="Waiting for device heartbeats." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-[800px] w-full text-left">
              <thead>
                <tr className="text-slate-300 text-xs uppercase tracking-wider">
                  <th className="py-3 pr-6">Truck</th>
                  <th className="py-3 pr-6">Status</th>
                  <th className="py-3 pr-6">Last heartbeat</th>
                  <th className="py-3 pr-6">Last Firebase update</th>
                  <th className="py-3 pr-6">Signal health</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr
                    key={r.id}
                    className="border-t border-slate-700/40 hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-4 pr-6 font-semibold text-white">{r.vehicleNumber}</td>
                    <td className="py-4 pr-6">
                      <StatusBadge status={r.online ? 'online' : 'offline'} />
                      <div className="text-slate-400 text-xs mt-1">
                        {r.ageSeconds == null ? '—' : `${Math.floor(r.ageSeconds)}s since last update`}
                      </div>
                    </td>
                    <td className="py-4 pr-6 text-slate-200 text-sm">{r.lastHeartbeat}</td>
                    <td className="py-4 pr-6 text-slate-200 text-sm">{r.lastFirebaseUpdate}</td>
                    <td className="py-4 pr-6">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${r.signalBadge.cls}`}
                      >
                        {r.signalBadge.text}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </PageShell>
  );
}

