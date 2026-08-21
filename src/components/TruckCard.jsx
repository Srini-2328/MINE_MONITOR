import React, { useMemo, useState } from "react";
import TruckDetailsModal from "./TruckDetailsModal";
import LiveMap from "./LiveMap";

const Info = ({ label, value }) => (
  <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-xl p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
    <p className="text-xs text-slate-300/90">{label}</p>
    <p className="text-white text-sm break-all font-medium">{value ?? "—"}</p>
  </div>
);


const TruckCard = ({ truck }) => {
  const [isExpanded, setIsExpanded] = useState(false); // level-1 (summary)
  const [isMoreExpanded, setIsMoreExpanded] = useState(false); // level-2 (full details)
  const [showModal, setShowModal] = useState(false);

  // Keep modal integration: open existing TruckDetailsModal for level-2
  const openMoreDetails = (e) => {
    if (e?.stopPropagation) e.stopPropagation();
    setShowModal(true);
  };

  const status = (truck?.status ?? "").toString();
  const getStatusColor = () => {
    switch (status.toLowerCase()) {
      case "loading":
        return "bg-amber-500/20 text-amber-400";
      case "travelling":
        return "bg-purple-500/20 text-purple-400";
      case "resting":
        return "bg-emerald-500/20 text-emerald-400";
      default:
        return "bg-blue-500/20 text-blue-400";
    }
  };

  const tripCountSummary = useMemo(() => {
    return {
      daily: truck?.dailyTripCount ?? "—",
      weekly: truck?.weeklyTripCount ?? "—",
      monthly: truck?.monthlyTripCount ?? "—",
      total: truck?.totalTripCount ?? "—",
    };
  }, [truck]);

  const formatMobile = (mobile) => {
    if (!mobile || mobile === "—") return "—";
    return `📞 ${mobile}`;
  };


  const contractSummary = useMemo(() => {
    return {
      company: truck?.contractCompany ?? "—",
      remainingDays: truck?.contractRemainingDays ?? "—",
    };
  }, [truck]);

  const maintenanceSummary = useMemo(() => {
    return {
      count: truck?.maintenanceCount ?? "—",
      last: truck?.lastMaintenanceDate ?? "—",
      next: truck?.nextMaintenanceDate ?? "—",
    };
  }, [truck]);

  const viewFullDetailsButtonClass =
    "mt-5 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors";

  const driverContactSummary = useMemo(() => {
    return {
      mobile: formatMobile(truck?.driverMobile ?? "—"),
      license: truck?.driverLicenseNumber ?? "—",
      experience: truck?.driverExperience ?? "—",
      shift: truck?.driverShift ?? "—",
      attendance: truck?.driverAttendance ?? "—",
    };
  }, [truck]);

  const driverImageSrc = truck?.driverPhoto || "";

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


  return (
    <>
      <div
        onClick={() => {
          // click card toggles first expansion
          setIsExpanded((v) => !v);
          // if user collapses, also collapse more
          if (isExpanded) setIsMoreExpanded(false);
        }}
        className={`bg-slate-900/40 backdrop-blur-md rounded-3xl 
        border border-white/10 hover:border-white/20 transition-all cursor-pointer 
        shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:shadow-[0_14px_40px_rgba(0,0,0,0.32)] 
        ${isExpanded ? "sm:col-span-2" : ""}`}
      >

        <div className="p-5">
          {/* Default Truck Card View (Level 0) */}
          <div className="flex items-center gap-4">
            {/* circular driver photo (collapsed) */}
            <div className="w-16 h-16 rounded-full overflow-hidden bg-white/5 border border-white/10 shadow-sm flex-shrink-0">
              <img
                src={driverImageSrc || fallbackAvatarSrc}
                alt={truck?.driverName || "Driver"}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // keep current src if exists; otherwise allow fallback via initial src
                  e.currentTarget.src = fallbackAvatarSrc;
                }}
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-white truncate">
                  {truck?.vehicleNumber ?? "—"}
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
                  {status}
                </span>
              </div>

              <div className="mt-1">
                <p className="text-slate-200/95 truncate font-medium">{truck?.driverName ?? "—"}</p>
                <p className="text-slate-400 text-sm truncate flex items-center gap-2">
                  <span aria-hidden className="text-blue-300">📞</span>
                  <span>{truck?.driverMobile ?? "—"}</span>
                </p>
                <p className="text-slate-400 text-sm truncate">
                  {truck?.truckBrand ?? "—"} {truck?.truckModel ?? "—"}
                </p>
              </div>
            </div>
          </div>


          {/* Level 1 summary expansion */}
          {isExpanded && (
            <div className="mt-5 pt-4 border-t border-white/10 animate-fade-in">
              {/* Trip Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Info label="Daily Trip Count" value={tripCountSummary.daily} />
                <Info label="Weekly Trip Count" value={tripCountSummary.weekly} />
                <Info label="Monthly Trip Count" value={tripCountSummary.monthly} />
                <Info label="Total Trip Count" value={tripCountSummary.total} />

                {/* Contract Details */}
                <Info label="Contract Company" value={contractSummary.company} />
                <Info label="Contract Remaining Days" value={contractSummary.remainingDays} />

                {/* Maintenance Details */}
                <Info label="Maintenance Count" value={maintenanceSummary.count} />
                <Info label="Last Maintenance Date" value={maintenanceSummary.last} />
                <Info label="Next Maintenance Date" value={maintenanceSummary.next} />

                {/* Driver Profile (photo + name + expanded driver fields) */}
                <div className="sm:col-span-2">
                  <div className="flex items-center gap-4 p-3 bg-white/5 border border-white/10 rounded-xl">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white/5 border border-white/10 flex-shrink-0">
                      <img
                        src={driverImageSrc || fallbackAvatarSrc}
                        alt={truck?.driverName || "Driver"}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = fallbackAvatarSrc;
                        }}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-white font-semibold truncate">
                        {truck?.driverName ?? "—"}
                      </p>
                      <p className="text-slate-400 text-sm truncate">
                        Driver Profile
                      </p>
                    </div>
                  </div>
                </div>

                <Info label="Driver Mobile" value={driverContactSummary.mobile} />
                <Info label="Driver License Number" value={driverContactSummary.license} />
                <Info label="Driver Experience" value={driverContactSummary.experience} />
                <Info label="Driver Shift" value={driverContactSummary.shift} />
                <Info label="Driver Attendance" value={driverContactSummary.attendance} />
              </div>

              {/* ==================== LIVE MAP ==================== */}

<div className="mt-6">
  <div className="flex items-center justify-between mb-3">
    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
      📍 Live Vehicle Location
    </h3>

    <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs">
      GPS {truck?.gpsStatus || "Online"}
    </span>
  </div>

  <div className="overflow-hidden rounded-2xl border border-white/10">
    <LiveMap
      lat={truck?.gpsLatitude}
      lng={truck?.gpsLongitude}
    />
  </div>

  <div className="grid grid-cols-2 gap-3 mt-4">
    <Info
      label="Latitude"
      value={truck?.gpsLatitude?.toFixed(6)}
    />

    <Info
      label="Longitude"
      value={truck?.gpsLongitude?.toFixed(6)}
    />

    <Info
      label="Current Location"
      value={truck?.currentLocation}
    />

    <Info
      label="Destination"
      value={truck?.destination}
    />
  </div>

  <button
    className="mt-4 w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-xl text-white font-semibold transition"
    onClick={() =>
      window.open(
        `https://www.google.com/maps?q=${truck.gpsLatitude},${truck.gpsLongitude}`,
        "_blank"
      )
    }
  >
    🌍 Open in Google Maps
  </button>
</div>

<button
  onClick={openMoreDetails}
  className={viewFullDetailsButtonClass}
>
  View Full Details
</button>
            </div>
          )}


          {/* Expand Indicator */}
          <div
            className={`mt-4 flex justify-center text-slate-400 transition-transform ${isExpanded ? "rotate-180" : ""}`}
          >
            ▼
          </div>
        </div>
      </div>

      <TruckDetailsModal
        truck={truck}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        status={status}
      />
    </>
  );
};

export default TruckCard;

