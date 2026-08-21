
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSupervisorSession } from '../services/sessionService';
import { subscribeToTrucks } from '../services/realtimeTrucksService';
import LiveIndicator from '../components/ui/LiveIndicator';
import PageShell from '../components/ui/PageShell';
import LiveMap from "../components/LiveMap";
function safeTimestampToLocale(value) {
  if (value == null || value === '') return '—';
  const n = typeof value === 'string' ? Number(value) : value;
  if (!Number.isFinite(n)) return '—';
  const isSeconds = n < 10_000_000_000;
  const ms = isSeconds ? n * 1000 : n;
  const d = new Date(ms);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleString();
}

export default function Dashboard() {
  const [supervisorName, setSupervisorName] = useState('');
  const [supervisorId, setSupervisorId] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    loading: 0,
    resting: 0,
    travelling: 0,
    maintenance: 0,
    breakdown: 0,
    availableDrivers: 0,
    todayTrips: 0,
    monthlyTrips: 0,
    materialTons: 0,
  });
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState('—');
  const firstSnapshotRef = useRef(false);
  const [selectedTruck, setSelectedTruck] = useState(null);


  useEffect(() => {
    const session = getSupervisorSession();
    setSupervisorName(session.supervisorName || '');
    setSupervisorId(session.supervisorId || '');

    const unsubscribe = subscribeToTrucks(
      (trucks) => {
        if (trucks.length > 0) {
        setSelectedTruck(trucks[0]);
}
        const loadingCount = trucks.filter((truck) => truck.status === 'loading').length;
        const restingCount = trucks.filter((truck) => truck.status === 'resting').length;
        const travellingCount = trucks.filter((truck) => truck.status === 'travelling').length;

        const maintenanceCount = 0;
        const breakdownCount = 0;
        const availableDrivers = 0;

        const todayTrips = trucks.reduce((acc, t) => acc + (Number(t.trip_count ?? t.tripsCount ?? 0) || 0), 0);
        const monthlyTrips = todayTrips * 4;

        const materialTons = trucks.reduce((acc, t) => {
          const w = Number(t.load_cell_weight ?? t.loadWeight ?? 0);
          // loadWeight may be like "85 tons"
          const numeric = typeof t.loadWeight === 'string' ? Number(t.loadWeight.replace(/[^0-9.]/g, '')) : w;
          return acc + (Number.isFinite(numeric) ? numeric : 0);
        }, 0);

        setStats({
          total: trucks.length,
          loading: loadingCount,
          resting: restingCount,
          travelling: travellingCount,
          maintenance: maintenanceCount,
          breakdown: breakdownCount,
          availableDrivers,
          todayTrips,
          monthlyTrips,
          materialTons,
        });


        // live last-updated: max timestamp across trucks (if available)
        const ts = trucks
          .map((t) => t.timestamp)
          .filter((t) => t != null)
          .reduce((max, v) => {
            const n = typeof v === 'string' ? Number(v) : v;
            return Number.isFinite(n) ? Math.max(max, n) : max;
          }, 0);

        if (ts > 0) setLastUpdated(safeTimestampToLocale(ts));

        if (!firstSnapshotRef.current) {
          firstSnapshotRef.current = true;
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
      }
    );

    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  const live = useMemo(() => {
    if (loading) return false;
    return lastUpdated !== '—';
  }, [loading, lastUpdated]);

  const realtimeLabel = useMemo(() => {
    if (loading) return 'Syncing...';
    if (lastUpdated === '—') return 'No data';
    return 'LIVE';
  }, [loading, lastUpdated]);

  const safeTotal = Math.max(1, Number(stats.total) || 1);

  const statCards = useMemo(
    () =>
      [
        {
          title: 'Total Trucks',
          count: loading ? '—' : stats.total,
          progress: loading ? 0 : (Number(stats.total) / safeTotal) * 100,
          icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
              />
            </svg>
          ),
          color: 'from-blue-600 to-blue-700',
          hoverColor: 'hover:from-blue-700 hover:to-blue-800',
          path: '/total',
        },
        {
          title: 'Currently Loading Trucks',
          count: loading ? '—' : stats.loading,
          progress: loading ? 0 : (Number(stats.loading) / safeTotal) * 100,
          icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          ),
          color: 'from-amber-500 to-orange-600',
          hoverColor: 'hover:from-amber-600 hover:to-orange-700',
          path: '/loading',
        },
        {
          title: 'Resting Trucks',
          count: loading ? '—' : stats.resting,
          progress: loading ? 0 : (Number(stats.resting) / safeTotal) * 100,
          icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          ),
          color: 'from-emerald-500 to-teal-600',
          hoverColor: 'hover:from-emerald-600 hover:to-teal-700',
          path: '/resting',
        },
        {
          title: 'Travelling Trucks',
          count: loading ? '—' : stats.travelling,
          progress: loading ? 0 : (Number(stats.travelling) / safeTotal) * 100,
          icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          ),
          color: 'from-purple-500 to-indigo-600',
          hoverColor: 'hover:from-purple-600 hover:to-indigo-700',
          path: '/travelling',
        },
        {
          title: 'Maintenance Trucks',
          count: loading ? '—' : stats.maintenance,
          progress: loading ? 0 : (Number(stats.maintenance) / safeTotal) * 100,
          icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0l-6-6a4 4 0 115.656-5.656l6 6a4 4 0 010 5.656z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172l5.656 5.656" />
            </svg>
          ),
          color: 'from-sky-500 to-cyan-600',
          hoverColor: 'hover:from-sky-600 hover:to-cyan-700',
          path: '/health',
        },
        {
          title: 'Breakdown Trucks',
          count: loading ? '—' : stats.breakdown,
          progress: loading ? 0 : (Number(stats.breakdown) / safeTotal) * 100,
          icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
          color: 'from-rose-500 to-red-600',
          hoverColor: 'hover:from-rose-600 hover:to-red-700',
          path: '/alerts',
        },
        {
          title: 'Available Drivers',
          count: loading ? '—' : stats.availableDrivers,
          progress: loading ? 0 : (Number(stats.availableDrivers) / safeTotal) * 100,
          icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11c0 1.657-1.79 3-4 3s-4-1.343-4-3 1.79-3 4-3 4 1.343 4 3z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14c-3.866 0-7 1.79-7 4v2h14v-2c0-2.21-3.134-4-7-4z" />
            </svg>
          ),
          color: 'from-lime-500 to-green-600',
          hoverColor: 'hover:from-lime-600 hover:to-green-700',
          path: '/health',
        },
        {
          title: "Today's Total Trips",
          count: loading ? '—' : stats.todayTrips,
          progress: loading ? 0 : Math.min(100, (Number(stats.todayTrips) / 200) * 100),
          icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 6h13" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h13" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 18h13" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6h.01" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h.01" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 18h.01" />
            </svg>
          ),
          color: 'from-indigo-500 to-violet-600',
          hoverColor: 'hover:from-indigo-600 hover:to-violet-700',
          path: '/analytics',
        },
        {
          title: 'Monthly Total Trips',
          count: loading ? '—' : stats.monthlyTrips,
          progress: loading ? 0 : Math.min(100, (Number(stats.monthlyTrips) / 800) * 100),
          icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h18v18H3V3z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11H8" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 15H8" />
            </svg>
          ),
          color: 'from-teal-500 to-emerald-600',
          hoverColor: 'hover:from-teal-600 hover:to-emerald-700',
          path: '/analytics',
        },
        {
          title: 'Total Material Transported (Tons)',
          count: loading ? '—' : Math.round(stats.materialTons),
          progress: loading ? 0 : Math.min(100, (Number(stats.materialTons) / 1500) * 100),
          icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h18v18H3V3z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h8" />
            </svg>
          ),
          color: 'from-slate-500 to-zinc-700',
          hoverColor: 'hover:from-slate-600 hover:to-zinc-800',
          path: '/reports',
        },
      ],
    [loading, stats, safeTotal]
  );
  


  return (
    
    <PageShell
      title="Dashboard"
      subtitle="Mining Truck Monitoring System"
      right={
        <>
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <div>
            <p className="text-white font-semibold">{supervisorName}</p>
            <p className="text-slate-400 text-sm">ID: {supervisorId}</p>
          </div>
        </>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {statCards.map((card, index) => (
          <Link
            key={card.title}
            to={card.path}
            className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600 transition-all transform hover:scale-[1.02] hover:-translate-y-1 animate-fade-in group ${
              card.hoverColor
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">{card.title}</p>
                <p className="text-4xl font-bold text-white">{card.count}</p>
              </div>
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}
              >
                {card.icon}
              </div>
            </div>
            <div className="mt-4 flex items-center text-slate-400 text-sm group-hover:text-white transition-colors">
              <span>View Details</span>
              <svg
                className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/30 animate-fade-in delay-400">
        <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
          <div>
            <h2 className="text-xl font-semibold text-white">System Overview</h2>
            <p className="text-slate-400 text-sm mt-1">Live fleet synchronization</p>
          </div>
          <div className="flex items-center gap-3">
            <LiveIndicator live={live} labelLive="LIVE" label={realtimeLabel} />
            <div>
              <p className="text-slate-400 text-xs">Last updated: {lastUpdated}</p>
            </div>
          </div>
        </div>
        

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-slate-800/50 rounded-xl">
            <p className="text-2xl font-bold text-blue-500">{stats.total}</p>
            <p className="text-slate-400 text-sm">Total Fleet</p>
          </div>
          <div className="text-center p-4 bg-slate-800/50 rounded-xl">
            <p className="text-2xl font-bold text-amber-500">{stats.loading}</p>
            <p className="text-slate-400 text-sm">Active Loading</p>
          </div>
          <div className="text-center p-4 bg-slate-800/50 rounded-xl">
            <p className="text-2xl font-bold text-emerald-500">{stats.resting}</p>
            <p className="text-slate-400 text-sm">On Break</p>
          </div>
          <div className="text-center p-4 bg-slate-800/50 rounded-xl">
            <p className="text-2xl font-bold text-purple-500">{stats.travelling}</p>
            <p className="text-slate-400 text-sm">En Route</p>
          </div>
        </div>
      </div>
      <div className="mt-8 bg-slate-800/30 rounded-2xl p-6 border border-slate-700/30">
    <h2 className="text-xl font-semibold text-white mb-4">
        Live Vehicle Location
    </h2>

    {selectedTruck && (
        <LiveMap
            lat={selectedTruck.gpsLatitude}
            lng={selectedTruck.gpsLongitude}
        />
    )}
</div>
    </PageShell>
  );
}

