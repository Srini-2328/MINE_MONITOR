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

  const formatMobile = (mobile) => {
    if (!mobile || mobile === '—') return '—';
    return `📞 ${mobile}`;
  };

  const fallbackAvatarSrc =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(`
      <svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
        <defs>
          <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
            <stop offset='0' stop-color='#38bdf8' stop-opacity='0.9'/>
            <stop offset='1' stop-color='#a78bfa' stop-opacity='0.9'/>
          </linearGradient>
        </defs>
        <rect width='160' height='160' rx='28' fill='url(#g)'/>
        <circle cx='80' cy='66' r='28' fill='rgba(0,0,0,0.25)'/>
        <path d='M30 140c10-34 36-52 50-52s40 18 50 52' fill='rgba(0,0,0,0.22)'/>
      </svg>
    `);

  const driverImageSrc = truck?.driverPhoto || '';

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-white/10 shadow-2xl shadow-black/40 animate-fade-in">
        {/* Header */}
        <div className={`bg-gradient-to-r ${getStatusColor()} p-6 rounded-t-3xl`}
          style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-white/20 border border-white/15">
                <img
                  src={driverImageSrc || fallbackAvatarSrc}
                  alt={truck.driverName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = fallbackAvatarSrc;
                  }}
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{truck.vehicleNumber}</h2>
                <p className="text-white/80">{truck.driverName}</p>
                <span className="inline-block mt-1 px-3 py-1 bg-white/20 rounded-full text-xs text-white capitalize">
                  {truck.status}
                </span>
                <p className="text-white/70 text-sm mt-1 flex items-center gap-2">
                  <span aria-hidden className="text-white/80">📞</span>
                  <span>{formatMobile(truck.driverMobile)}</span>
                </p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center text-white transition-colors border border-white/15"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">

          <Section
            title="Truck Information"
            icon={
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CardItem label="Truck ID" value={truck?.truckId ?? truck?.id} />
              <CardItem label="Truck Brand" value={truck?.truckBrand} />
              <CardItem label="Truck Model" value={truck?.truckModel} />
              <CardItem label="Truck Type" value={truck?.truckType} />
              <CardItem label="Material Type" value={truck?.materialType} />
              <CardItem label="Maximum Capacity" value={truck?.maximumCapacity} />
            </div>
          </Section>

          <Section
            title="Location"
            icon={
              <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21s-7-4.35-7-11a7 7 0 0114 0c0 6.65-7 11-7 11z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CardItem label="Current Location" value={truck?.currentLocation} />
              <CardItem label="Destination" value={truck?.destination} />
              <CardItem label="GPS Latitude" value={truck?.gpsLatitude} />
              <CardItem label="GPS Longitude" value={truck?.gpsLongitude} />
              <CardItem label="Route Status" value={truck?.routeStatus} />
            </div>
          </Section>

          <Section
            title="Vehicle"
            icon={
              <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12h16M4 12l2-6h12l2 6v7a2 2 0 01-2 2H6a2 2 0 01-2-2v-7z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 18h.01M17 18h.01" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CardItem label="Speed" value={truck?.speed} />
              <CardItem label="Fuel Level" value={truck?.fuelLevel} />
              <CardItem label="Fuel Consumption" value={truck?.fuelConsumption} />
              <CardItem label="Load Weight" value={truck?.loadWeight} />
              <CardItem label="Vehicle Health" value={truck?.vehicleHealth} />
            </div>
          </Section>

          <Section
            title="Trips"
            icon={
              <svg className="w-5 h-5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h8z" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CardItem label="Daily Trip Count" value={truck?.dailyTripCount} />
              <CardItem label="Weekly Trip Count" value={truck?.weeklyTripCount} />
              <CardItem label="Monthly Trip Count" value={truck?.monthlyTripCount} />
              <CardItem label="Total Trip Count" value={truck?.totalTripCount} />
            </div>
          </Section>

          <Section
            title="Maintenance"
            icon={
              <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CardItem label="Maintenance Count" value={truck?.maintenanceCount} />
              <CardItem label="Last Maintenance Date" value={truck?.lastMaintenanceDate} />
              <CardItem label="Next Maintenance Date" value={truck?.nextMaintenanceDate} />
            </div>
          </Section>

          <Section
            title="Certificates"
            icon={
              <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CardItem label="Insurance Expiry" value={truck?.insuranceExpiry} />
              <CardItem label="Fitness Certificate Expiry" value={truck?.fitnessCertificateExpiry} />
              <CardItem label="Pollution Certificate Expiry" value={truck?.pollutionCertificateExpiry} />
            </div>
          </Section>

          <Section
            title="Driver Details"
            icon={
              <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CardItem label="Driver ID" value={truck?.driverId} />
              <CardItem
                label="Driver Mobile"
                value={truck?.driverMobile ? `📞 ${truck?.driverMobile}` : "—"}
              />
              <CardItem label="Driver License Number" value={truck?.driverLicenseNumber} />
              <CardItem label="Driver Experience" value={truck?.driverExperience} />
              <CardItem label="Driver Shift" value={truck?.driverShift} />
              <CardItem label="Driver Attendance" value={truck?.driverAttendance} />
            </div>
          </Section>

          <Section
            title="Hardware Status"
            icon={
              <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 6h-6l-2-2h-6v18h14V6z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h6" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CardItem label="GPS Status" value={truck?.gpsStatus} />
              <CardItem label="Relay Status" value={truck?.relayStatus} />
              <CardItem label="ESP32 Status" value={truck?.esp32Status} />
              <CardItem label="LCD Status" value={truck?.lcdStatus} />
              <CardItem label="GSM Signal" value={truck?.gsmSignal} />
              <CardItem label="Load Cell Status" value={truck?.loadCellStatus} />
            </div>
          </Section>

          <Section
            title="Vehicle Health"
            icon={
              <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7z" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CardItem label="Engine Hours" value={truck?.engineHours} />
              <CardItem label="Battery Health" value={truck?.batteryHealth} />
              <CardItem label="Tyre Condition" value={truck?.tyreCondition} />
              <CardItem label="Brake Status" value={truck?.brakeStatus} />
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
};

const CardItem = ({ label, value }) => (
  <div className="bg-slate-700/50 p-4 rounded-xl">
    <p className="text-slate-400 text-sm">{label}</p>
    <p className="text-white font-semibold">{value ?? "—"}</p>
  </div>
);

  const Section = ({ title, icon, children }) => (
    <div className="bg-white/0">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-white/5 border border-white/10">
          {icon}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );


export default TruckDetailsModal;
