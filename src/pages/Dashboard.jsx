import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTotalTrucksCount, getTrucksCountByStatus } from '../data/truckData';

const Dashboard = () => {
  const [supervisorName, setSupervisorName] = useState('');
  const [supervisorId, setSupervisorId] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    loading: 0,
    resting: 0,
    travelling: 0
  });

  useEffect(() => {
    // Get supervisor data from localStorage
    const name = localStorage.getItem('supervisorName') || 'Supervisor';
    const id = localStorage.getItem('supervisorId') || 'N/A';
    setSupervisorName(name);
    setSupervisorId(id);

    // Get truck statistics
    setStats({
      total: getTotalTrucksCount(),
      loading: getTrucksCountByStatus('loading'),
      resting: getTrucksCountByStatus('resting'),
      travelling: getTrucksCountByStatus('travelling')
    });
  }, []);

const statCards = [
    {
      title: 'Total Trucks',
      count: stats.total,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
        </svg>
      ),
      color: 'from-blue-600 to-blue-700',
      hoverColor: 'hover:from-blue-700 hover:to-blue-800',
      path: '/total'
    },
    {
      title: 'Loading Trucks',
      count: stats.loading,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      color: 'from-amber-500 to-orange-600',
      hoverColor: 'hover:from-amber-600 hover:to-orange-700',
      path: '/loading'
    },
    {
      title: 'Resting Trucks',
      count: stats.resting,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
        </svg>
      ),
      color: 'from-emerald-500 to-teal-600',
      hoverColor: 'hover:from-emerald-600 hover:to-teal-700',
      path: '/resting'
    },
    {
      title: 'Travelling Trucks',
      count: stats.travelling,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      ),
      color: 'from-purple-500 to-indigo-600',
      hoverColor: 'hover:from-purple-600 hover:to-indigo-700',
      path: '/travelling'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-slate-700/50 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">Dashboard</h1>
              <p className="text-slate-400 mt-1">Mining Truck Monitoring System</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold">{supervisorName}</p>
                <p className="text-slate-400 text-sm">ID: {supervisorId}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {statCards.map((card, index) => (
            <Link
              key={card.title}
              to={card.path}
              className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600 transition-all transform hover:scale-[1.02] hover:-translate-y-1 animate-fade-in group ${card.hoverColor}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium mb-1">{card.title}</p>
                  <p className="text-4xl font-bold text-white">{card.count}</p>
                </div>
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  {card.icon}
                </div>
              </div>
              <div className="mt-4 flex items-center text-slate-400 text-sm group-hover:text-white transition-colors">
                <span>View Details</span>
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Info */}
        <div className="mt-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/30 animate-fade-in delay-400">
          <h2 className="text-xl font-semibold text-white mb-4">System Overview</h2>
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
      </div>
    </div>
  );
};

export default Dashboard;
