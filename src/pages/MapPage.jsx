import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { subscribeToTrucks } from '../services/realtimeTrucksService';
import BottomNav from "../components/BottomNav";
function statusColor(status) {
  switch ((status || '').toLowerCase()) {
    case 'travelling':
      return 'bg-purple-500';
    case 'loading':
      return 'bg-amber-500';
    case 'resting':
      return 'bg-emerald-500';
    default:
      return 'bg-blue-500';
  }
}

function TruckMarkerIcon({ status }) {
  const color = statusColor(status);
  // Simple divIcon via inline SVG fallback (no external assets)
  const html = `
    <div style="display:flex; align-items:center; justify-content:center; width:22px; height:22px; border-radius:9999px; background:${color}; box-shadow: 0 0 0 3px rgba(0,0,0,0.25); border:2px solid rgba(255,255,255,0.85);"> 
      <span style="font-size:10px; color:white; font-weight:700; line-height:1;">T</span>
    </div>
  `;
  // Leaflet divIcon
  const L = require('leaflet');
  return L.divIcon({ html, className: '', iconSize: [22, 22], iconAnchor: [11, 11] });
}

const Recenter = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (!center) return;
    map.setView(center, map.getZoom(), { animate: true });
  }, [center, map]);
  return null;
};

const MapPage = () => {
  const [trucks, setTrucks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = subscribeToTrucks(
      (list) => {
        setTrucks(list);
        setLoading(false);
      },
      (err) => {
        setError(err?.message || 'Failed to load map data');
        setLoading(false);
      }
    );

    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  const markers = useMemo(() => {
    return (trucks || [])
      .filter((t) => t.latitude != null && t.longitude != null)
      .map((t) => ({
        truck: t,
        position: [t.latitude, t.longitude],
      }));
  }, [trucks]);

  const center = useMemo(() => {
    if (markers.length === 0) return [11.0, 78.0];
    const m = markers[0];
    return m.position;
  }, [markers]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 animate-pulse">
            <div className="h-6 w-1/3 bg-slate-700/70 rounded mb-4" />
            <div className="h-4 w-2/3 bg-slate-700/70 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
        <div className="max-w-5xl mx-auto text-red-400 bg-slate-800/50 border border-red-500/30 rounded-2xl p-6">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-slate-700/50 animate-fade-in flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Link to="/total" className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-xl flex items-center justify-center text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">Live GPS Map</h1>
              <p className="text-slate-400">Real-time truck positions</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
          <MapContainer center={center} zoom={12} style={{ height: 520, width: '100%' }}>
            <Recenter center={center} />
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
            {markers.map(({ truck, position }) => {
              const icon = TruckMarkerIcon({ status: truck.status });
              return (
                <Marker
                  key={truck.id}
                  position={position}
                  icon={icon}
                  eventHandlers={{
                    click: () => {
                      navigate(`/truck/${encodeURIComponent(truck.id)}`);
                    },
                  }}
                >
                  <Popup>
                    <div className="text-sm">
                      <div className="font-bold">{truck.vehicleNumber}</div>
                      <div className="text-slate-300">{truck.status}</div>
                      <div className="text-slate-300">{truck.destination}</div>
                      <div className="mt-2"><button onClick={() => navigate(`/truck/${encodeURIComponent(truck.id)}`)} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-white">View Details</button></div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default MapPage;

