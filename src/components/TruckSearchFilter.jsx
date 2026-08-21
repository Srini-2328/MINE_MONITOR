import React, { useMemo } from 'react';

const statusOptions = [
  { value: 'all', label: 'All' },
  { value: 'loading', label: 'Loading' },
  { value: 'travelling', label: 'Travelling' },
  { value: 'resting', label: 'Resting' },
];

export default function TruckSearchFilter({
  searchTruckId,
  setSearchTruckId,
  searchDriverName,
  setSearchDriverName,
  statusFilter,
  setStatusFilter,
}) {
  const statusSelect = useMemo(() => {
    return statusOptions;
  }, []);

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-slate-300 text-xs font-semibold">Search Truck ID</label>
          <input
            value={searchTruckId}
            onChange={(e) => setSearchTruckId(e.target.value)}
            placeholder="e.g. MT-001"
            className="mt-1 w-full bg-slate-900/40 border border-slate-700/60 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-slate-300 text-xs font-semibold">Search Driver Name</label>
          <input
            value={searchDriverName}
            onChange={(e) => setSearchDriverName(e.target.value)}
            placeholder="e.g. John"
            className="mt-1 w-full bg-slate-900/40 border border-slate-700/60 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-slate-300 text-xs font-semibold">Filter Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="mt-1 w-full bg-slate-900/40 border border-slate-700/60 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500"
          >
            {statusSelect.map((o) => (
              <option key={o.value} value={o.value} className="bg-slate-900">
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

