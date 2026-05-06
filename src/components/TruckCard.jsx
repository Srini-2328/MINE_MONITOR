import React, { useState } from 'react';
import TruckDetailsModal from './TruckDetailsModal';

const TruckCard = ({ truck, expandedFields = ['mobileNumber', 'destination'] }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleCardClick = () => {
    setIsExpanded(!isExpanded);
  };

  const handleViewDetails = (e) => {
    e.stopPropagation();
    setShowModal(true);
  };

  const getStatusColor = () => {
    switch (truck.status) {
      case 'loading': return 'bg-amber-500/20 text-amber-500';
      case 'resting': return 'bg-emerald-500/20 text-emerald-500';
      case 'travelling': return 'bg-purple-500/20 text-purple-500';
      default: return 'bg-blue-500/20 text-blue-500';
    }
  };

  return (
    <>
      <div 
        className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-slate-600 transition-all duration-300 cursor-pointer ${isExpanded ? 'col-span-1 sm:col-span-2' : ''}`}
        onClick={handleCardClick}
      >
        <div className="p-5">
          {/* Header */}
          <div className="flex items-center gap-4">
            {/* Driver Photo */}
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-700 flex-shrink-0">
              <img 
                src={truck.driverPhoto} 
                alt={truck.driverName}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Main Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white truncate">{truck.vehicleNumber}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
                  {truck.status.charAt(0).toUpperCase() + truck.status.slice(1)}
                </span>
              </div>
              <p className="text-slate-300 truncate">{truck.driverName}</p>
              <div className="flex items-center gap-3 mt-1">
<p className="text-slate-400 text-sm flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {truck.tripsPerDay || 0} trips/day
                </p>
              </div>
            </div>
          </div>

          {/* Expanded Details */}
          {isExpanded && (
            <div className="mt-4 pt-4 border-t border-slate-700/50 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {expandedFields.includes('mobileNumber') && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-700/50 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs">Mobile</p>
                      <p className="text-white text-sm">{truck.mobileNumber}</p>
                    </div>
                  </div>
                )}
                
                {expandedFields.includes('destination') && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-700/50 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs">Destination</p>
                      <p className="text-white text-sm">{truck.destination}</p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* View Details Button */}
              <button
                onClick={handleViewDetails}
                className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View Full Details
              </button>
            </div>
          )}

          {/* Expand Indicator */}
          <div className={`mt-4 flex items-center justify-center text-slate-500 text-sm transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      <TruckDetailsModal 
        truck={truck} 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        status={truck.status}
      />
    </>
  );
};

export default TruckCard;
