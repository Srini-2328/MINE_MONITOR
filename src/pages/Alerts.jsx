import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import TruckSearchFilter from '../components/TruckSearchFilter';
import { subscribeToDerivedAlerts, severityBadgeClasses } from '../services/alertsRealtimeService';
import { subscribeToAllTrucksNormalized } from '../services/trucksRealtimeNormalizedService';
import LiveIndicator from '../components/ui/LiveIndicator';
import EmptyState from '../components/ui/EmptyState';
import { SkeletonBlock } from '../components/ui/Skeleton';
import PageShell from '../components/ui/PageShell';

import BottomNav from "../components/BottomNav";

const severitySortOrder = { high: 0, medium: 1, low: 2 };

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [alertsLoading, setAlertsLoading] = useState(true);
  const [alertsError, setAlertsError] = useState('');

  const [trucks, setTrucks] = useState([]);

  // Search/filter state (search by truck ID + driver name + status)
  const [searchTruckId, setSearchTruckId] = useState('');
  const [searchDriverName, setSearchDriverName] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const unsub = subscribeToDerivedAlerts(
      (next) => {
        setAlerts(next);
        setAlertsLoading(false);
      },
      (err) => {
        setAlertsError(err?.message || 'Failed to load alerts');
        setAlertsLoading(false);
      }
    );
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  useEffect(() => {
    const unsub = subscribeToAllTrucksNormalized(
      (list) => setTrucks(list),
      () => {}
    );
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  const filteredTrucks = useMemo(() => {
    const idNeedle = searchTruckId.trim().toLowerCase();
    const driverNeedle = searchDriverName.trim().toLowerCase();

    return (trucks || [])
      .filter((t) => {
        if (statusFilter === 'all') return true;
        return t.status === statusFilter;
      })
      .filter((t) => {
        if (!idNeedle && !driverNeedle) return true;

        const truckIdStr = (t.vehicleNumber || t.truck_number || t.id || '').toString().toLowerCase();
        const driverStr = (t.driverName || '').toString().toLowerCase();

        const matchesId = !idNeedle || truckIdStr.includes(idNeedle);
        const matchesDriver = !driverNeedle || driverStr.includes(driverNeedle);

        return matchesId && matchesDriver;
      });
  }, [trucks, searchTruckId, searchDriverName, statusFilter]);

  const notificationBadgeCount = useMemo(() => {
    if (!alerts || alerts.length === 0) return 0;
    return alerts.length;
  }, [alerts]);

  const live = !alertsLoading && notificationBadgeCount > 0;


  const sortedAlerts = useMemo(() => {
    return [...alerts].sort((a, b) => {
      const sa = severitySortOrder[a.severity] ?? 99;
      const sb = severitySortOrder[b.severity] ?? 99;
      if (sa !== sb) return sa - sb;
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });
  }, [alerts]);

  return (
    <PageShell
      title="Alerts & Notifications"
      subtitle="Realtime safety monitoring"
      right={
        <>
          <div className="relative">
            <Link
              to="/map"
              className="w-12 h-12 bg-slate-700 hover:bg-slate-600 rounded-xl flex items-center justify-center text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-300 font-semibold">Notification badge</div>
            <div className="text-white text-2xl font-bold">
              {notificationBadgeCount}
              <span className="ml-2 text-xs text-slate-400">items</span>
            </div>
          </div>
        </>
      }
    >
      <TruckSearchFilter
        searchTruckId={searchTruckId}
        setSearchTruckId={setSearchTruckId}
        searchDriverName={searchDriverName}
        setSearchDriverName={setSearchDriverName}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-5 gap-5">
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-4 md:p-6">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="text-white font-semibold">Alerts Panel</h2>
                  <p className="text-slate-400 text-sm mt-1">Click-through is based on truck markers/details.</p>
                </div>
                <LiveIndicator live={live} labelLive="LIVE" label="Watching" />

              </div>


              {alertsLoading ? (
                <div className="mt-4 space-y-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="p-4 rounded-xl border border-slate-700/50 bg-slate-800/20">
                      <SkeletonBlock className="h-5 w-2/3" />
                      <div className="mt-3 space-y-2">
                        <SkeletonBlock className="h-4 w-11/12" />
                        <SkeletonBlock className="h-3 w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : alertsError ? (
                <div className="mt-4 text-red-400">{alertsError}</div>
              ) : sortedAlerts.length === 0 ? (
                <EmptyState title="No active alerts" subtitle="Safety system is normal right now." />
              ) : (
                <div className="mt-4 space-y-3">
                  {sortedAlerts.map((a) => (
                    <div
                      key={a.id}
                      className={`p-4 rounded-xl border ${severityBadgeClasses(a.severity)} transition-all hover:translate-y-[-2px] hover:border-slate-500/80`}
                    >

                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-white font-semibold">{a.type}</div>
                          <div className="text-slate-200 text-sm mt-1">
                            {a.truckNumber} • {a.message}
                          </div>
                          <div className="text-slate-300 text-xs mt-2">{a.createdAt}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-slate-200 font-semibold">Severity</div>
                          <div className="capitalize text-sm text-white font-bold">{a.severity}</div>
                        </div>
                      </div>

                      {/* Link to truck details */}
                      <div className="mt-3">
                        <Link
                          to={`/truck/${encodeURIComponent(a.truckId)}`}
                          className="inline-flex items-center justify-center w-full px-3 py-2 rounded-lg bg-slate-900/50 hover:bg-slate-900 text-white border border-slate-700"
                        >
                          Open Truck Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-4 md:p-6">
              <h2 className="text-white font-semibold">Truck Snapshot (Filtered)</h2>
              <p className="text-slate-400 text-sm mt-1">Search + filter results for the fleet.</p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredTrucks.slice(0, 10).map((t) => (
                  <Link
                    key={t.id}
                    to={`/truck/${encodeURIComponent(t.id)}`}
                    className="bg-slate-900/30 border border-slate-700/60 rounded-xl p-3 hover:border-slate-500/80 transition-all hover:-translate-y-1"
                  >

                    <div className="text-white font-semibold">{t.vehicleNumber}</div>
                    <div className="text-slate-300 text-sm">{t.driverName}</div>
                    <div className="mt-2 text-slate-400 text-xs">Status: {t.status}</div>
                  </Link>
                ))}
              </div>

              {filteredTrucks.length > 10 && (
                <div className="mt-3 text-slate-400 text-sm">Showing first 10 results…</div>
              )}
            </div>
          </div>
      </div>
    </PageShell>
  );
}

