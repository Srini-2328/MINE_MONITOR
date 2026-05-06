import React from 'react';

const TruckDetailsModal = ({ truck, isOpen, onClose, status }) => {
  if (!isOpen || !truck) return null;

  const getStatusColor = () => {
    switch (status) {
      case 'loading': return 'from-amber-500 to-orange-600';
      case 'resting': return 'from-emerald-500 to-teal-600';
      case 'travelling': return 'from-purple-500 to-indigo-600';
      default: return 'from-blue-500 to-blue-600';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-slate-700 shadow-2xl animate-fade-in">
        {/* Header */}
        <div className={`bg-gradient-to-r ${getStatusColor()} p-6 rounded-t-2xl`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-white/20">
                <img 
                  src={truck.driverPhoto} 
                  alt={truck.driverName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{truck.vehicleNumber}</h2>
                <p className="text-white/80">{truck.driverName}</p>
                <span className="inline-block mt-1 px-3 py-1 bg-white/20 rounded-full text-xs text-white capitalize">
                  {truck.status}
                </span>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Truck Details (for loading & travelling) */}
          {(status === 'loading' || status === 'travelling') && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
                Truck Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-700/50 p-4 rounded-xl">
                  <p className="text-slate-400 text-sm">Load Weight</p>
                  <p className="text-white font-semibold">{truck.loadWeight}</p>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-xl">
                  <p className="text-slate-400 text-sm">Destination</p>
                  <p className="text-white font-semibold">{truck.destination}</p>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-xl col-span-1 sm:col-span-2">
                  <p className="text-slate-400 text-sm">GPS Route</p>
                  <p className="text-white font-semibold">{truck.gpsRoute}</p>
                </div>
              </div>
            </div>
          )}

          {/* Trip & Contract Details (common) */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Trip & Contract Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 p-4 rounded-xl">
                <p className="text-slate-400 text-sm">Trip Count (Total)</p>
                <p className="text-white font-semibold">{truck.tripsCount}</p>
              </div>
              <div className="bg-slate-700/50 p-4 rounded-xl">
                <p className="text-slate-400 text-sm">Trips Per Month</p>
                <p className="text-white font-semibold">{truck.tripsPerMonth}</p>
              </div>
              <div className="bg-slate-700/50 p-4 rounded-xl">
                <p className="text-slate-400 text-sm">Contract Remaining Days</p>
                <p className="text-white font-semibold">{truck.contractDays} days</p>
              </div>
              <div className="bg-slate-700/50 p-4 rounded-xl">
                <p className="text-slate-400 text-sm">Maintenance Count</p>
                <p className="text-white font-semibold">{truck.maintenanceCount}</p>
              </div>
            </div>
          </div>

          {/* Maintenance Details */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Maintenance
            </h3>
            <div className="bg-slate-700/50 p-4 rounded-xl">
              <p className="text-slate-400 text-sm">Last Maintenance Date</p>
              <p className="text-white font-semibold">{truck.lastMaintenanceDate}</p>
            </div>
          </div>

          {/* Driver Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Driver Contact
            </h3>
            <div className="bg-slate-700/50 p-4 rounded-xl">
              <p className="text-slate-400 text-sm">Mobile Number</p>
              <p className="text-white font-semibold">{truck.mobileNumber}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TruckDetailsModal;
