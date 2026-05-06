import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TruckCard from '../components/TruckCard';
import { truckData } from '../data/truckData';

const TotalTrucks = () => {
  const [trucks, setTrucks] = useState([]);
  const [supervisorName, setSupervisorName] = useState('');
  const [supervisorId, setSupervisorId] = useState('');

  useEffect(() => {
    setTrucks(truckData);
    setSupervisorName(localStorage.getItem('supervisorName') || 'Supervisor');
    setSupervisorId(localStorage.getItem('supervisorId') || 'N/A');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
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
                <h1 className="text-2xl md:text-3xl font-bold text-white">Total Trucks</h1>
                <p className="text-slate-400">Complete fleet overview</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold">{supervisorName}</p>
                <p className="text-slate-400 text-sm">ID: {supervisorId}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-6 animate-fade-in delay-100">
          <div className="bg-blue-500/20 px-4 py-2 rounded-xl">
            <span className="text-blue-500 font-semibold">{trucks.length}</span>
            <span className="text-slate-400 ml-2">Total Trucks</span>
          </div>
          <div className="bg-amber-500/20 px-4 py-2 rounded-xl">
            <span className="text-amber-500 font-semibold">
              {trucks.filter(t => t.status === 'loading').length}
            </span>
            <span className="text-slate-400 ml-2">Loading</span>
          </div>
          <div className="bg-emerald-500/20 px-4 py-2 rounded-xl">
            <span className="text-emerald-500 font-semibold">
              {trucks.filter(t => t.status === 'resting').length}
            </span>
            <span className="text-slate-400 ml-2">Resting</span>
          </div>
          <div className="bg-purple-500/20 px-4 py-2 rounded-xl">
            <span className="text-purple-500 font-semibold">
              {trucks.filter(t => t.status === 'travelling').length}
            </span>
            <span className="text-slate-400 ml-2">Travelling</span>
          </div>
        </div>

        {/* Trucks Grid */}
        {trucks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {trucks.map((truck, index) => (
              <div 
                key={truck.id} 
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <TruckCard truck={truck} expandedFields={['mobileNumber', 'destination']} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
              </svg>
            </div>
            <p className="text-slate-400">No trucks available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TotalTrucks;
