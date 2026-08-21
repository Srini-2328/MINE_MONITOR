import React, { useMemo } from 'react';
import BottomNav from "../components/BottomNav";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import Panel from '../components/ui/Panel';
import { useTrucksRealtimeNormalized } from '../hooks/useTrucksRealtimeNormalized';
import LiveIndicator from '../components/ui/LiveIndicator';
import EmptyState from '../components/ui/EmptyState';
import { SkeletonBlock } from '../components/ui/Skeleton';
import PageShell from '../components/ui/PageShell';

const statusToColor = {
  travelling: '#8b5cf6',
  loading: '#f59e0b',
  resting: '#10b981',
};

function formatDayLabel(iso) {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    return '—';
  }
}

export default function Analytics() {
  const { trucks, loading, error } = useTrucksRealtimeNormalized();

  const normalizedTrucks = useMemo(() => trucks || [], [trucks]);

  const trucksByStatus = useMemo(() => {
    const counts = { travelling: 0, loading: 0, resting: 0 };
    for (const t of normalizedTrucks) {
      const s = (t.status || '').toLowerCase();
      if (s in counts) counts[s] += 1;
    }
    return [
      { name: 'travelling', value: counts.travelling },
      { name: 'loading', value: counts.loading },
      { name: 'resting', value: counts.resting },
    ];
  }, [normalizedTrucks]);

  const tripsPerTruck = useMemo(() => {
    const list = normalizedTrucks
      .map((t) => ({
        truck: t.vehicleNumber || t.truckId,
        trips: Number(t.trip_count ?? t.tripsCount ?? 0) || 0,
      }))
      .sort((a, b) => b.trips - a.trips);

    return list.slice(0, 12);
  }, [normalizedTrucks]);

  const dailyUtilization = useMemo(() => {
    // Heuristic: if we have `timestamp`, bin by day using truck timestamp.
    // If not available, fall back to derived tripsCount buckets.
    const dayMap = new Map();

    for (const t of normalizedTrucks) {
      const ts = t.timestamp;
      if (ts == null) continue;
      const n = typeof ts === 'string' ? Number(ts) : ts;
      if (!Number.isFinite(n)) continue;
      const isSeconds = n < 10_000_000_000;
      const ms = isSeconds ? n * 1000 : n;
      const d = new Date(ms);
      if (Number.isNaN(d.getTime())) continue;
      const key = d.toISOString().slice(0, 10); // YYYY-MM-DD
      const prev = dayMap.get(key) || { day: key, trips: 0 };
      prev.trips += Number(t.trip_count ?? t.tripsCount ?? 0) || 0;
      dayMap.set(key, prev);
    }

    let arr = Array.from(dayMap.values()).sort((a, b) => a.day.localeCompare(b.day));
    if (arr.length === 0) {
      // fallback: treat tripsCount distribution as "daily" summary
      const totalTrips = normalizedTrucks.reduce(
        (acc, t) => acc + (Number(t.trip_count ?? t.tripsCount ?? 0) || 0),
        0
      );
      arr = [
        { day: new Date().toISOString().slice(0, 10), trips: totalTrips },
        { day: new Date(Date.now() - 86400000).toISOString().slice(0, 10), trips: 0 },
        { day: new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10), trips: 0 },
      ];
    }

    return arr.slice(Math.max(0, arr.length - 7)).map((x) => ({
      dayLabel: formatDayLabel(`${x.day}T00:00:00.000Z`),
      trips: x.trips,
    }));
  }, [normalizedTrucks]);

  const weightMonitoring = useMemo(() => {
    // Show a "current load" snapshot: use load_cell_weight.
    const list = normalizedTrucks
      .map((t) => {
        const w = Number(t.load_cell_weight ?? 0);
        return {
          truck: t.vehicleNumber || t.truckId,
          weight: Number.isFinite(w) ? w : 0,
        };
      })
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 12);

    return list;
  }, [normalizedTrucks]);

  const live = !loading && (normalizedTrucks || []).length > 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Panel key={i} className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-3">
                  <SkeletonBlock className="h-4 w-1/2" />
                  <SkeletonBlock className="h-3 w-24" />
                </div>
                <div className="h-64 rounded-xl bg-slate-800/20 animate-skeleton-shimmer" />
              </Panel>
            ))}
          </div>
        </div>
      </div>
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
      title="Live Analytics"
      subtitle="Realtime charts for fleet performance"
      right={
        <LiveIndicator
          live={live}
          labelLive="LIVE"
          label={normalizedTrucks.length ? 'Watching' : 'Syncing...'}
        />
      }
    >
      {normalizedTrucks.length === 0 ? (
        <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/30">
          <EmptyState title="No analytics data" subtitle="Waiting for telemetry to populate the charts." />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Panel className="p-4 md:p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={trucksByStatus}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={55}
                        outerRadius={85}
                      >
                        {trucksByStatus.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={statusToColor[entry.name] || '#38bdf8'}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </Panel>

          <Panel className="p-4 md:p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-white font-semibold">Weight monitoring</div>
                <div className="text-slate-400 text-sm">Top trucks by load</div>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weightMonitoring} margin={{ top: 10, right: 10, left: -10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="truck" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#94a3b8' }} />
                  <Tooltip />
                  <Bar dataKey="weight" fill="#60a5fa" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel className="p-4 md:p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-white font-semibold">Trips per truck</div>
                <div className="text-slate-400 text-sm">Most trips (top 12)</div>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tripsPerTruck} margin={{ top: 10, right: 10, left: -10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="truck" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#94a3b8' }} />
                  <Tooltip />
                  <Bar dataKey="trips" fill="#a78bfa" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel className="p-4 md:p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-white font-semibold">Daily utilization</div>
                <div className="text-slate-400 text-sm">Derived from telemetry timestamps</div>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyUtilization} margin={{ top: 10, right: 10, left: -10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="dayLabel" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#94a3b8' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="trips" stroke="#34d399" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </div>
      )}
    </PageShell>
  );
}

