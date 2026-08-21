import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TruckCard from '../components/TruckCard';
import { subscribeToTrucksByStatus } from '../services/realtimeTrucksService';
import { getSupervisorSession } from '../services/sessionService';
import LiveMap from "../components/LiveMap";
import BottomNav from "../components/BottomNav";

const LoadingTrucks = () => {
  const [trucks, setTrucks] = useState([]);
  const [supervisorName, setSupervisorName] = useState('');
  const [supervisorId, setSupervisorId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const session = getSupervisorSession();
    setSupervisorName(session.supervisorName);
    setSupervisorId(session.supervisorId);

    const unsubscribe = subscribeToTrucksByStatus(
      'loading',
      (list) => {
        setTrucks(list);
        setLoading(false);
      },
      (err) => {
        setError(err?.message || 'Failed to load trucks');
        setLoading(false);
      }
    );

    return () => unsubscribe?.();
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-slate-700/50 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link
                to="/dashboard"
                className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-xl flex items-center justify-center text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">Loading Trucks</h1>
                <p className="text-slate-400">Trucks currently loading</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold">{supervisorName}</p>
                <p className="text-slate-400 text-sm">ID: {supervisorId}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6 animate-fade-in delay-100">
          <div className="bg-amber-500/20 px-4 py-2 rounded-xl">
            <span className="text-amber-500 font-semibold">{trucks.length}</span>
            <span className="text-slate-400 ml-2">Trucks Loading</span>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading...</div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-400">{error}</p>
          </div>
        ) : trucks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {trucks.map((truck, index) => (
              <div key={truck.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <TruckCard truck={truck} expandedFields={['mobileNumber', 'destination']} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 01-.707-.293l-2.414-2.414a1 1 0 00-.707.293v2.586h6z" />
              </svg>
            </div>
            <p className="text-slate-400">No trucks currently loading</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoadingTrucks;

