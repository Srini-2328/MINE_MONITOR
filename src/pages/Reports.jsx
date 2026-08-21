import React, { useMemo, useState } from 'react';
import jsPDF from 'jspdf';
import Panel from '../components/ui/Panel';
import { useTrucksRealtimeNormalized } from '../hooks/useTrucksRealtimeNormalized';
import LiveIndicator from '../components/ui/LiveIndicator';
import PageShell from '../components/ui/PageShell';
import BottomNav from "../components/BottomNav";

function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function toCsv(rows) {
  if (!rows.length) return '';
  const header = Object.keys(rows[0]);
  const escape = (v) => {
    const s = v == null ? '' : String(v);
    if (/[\n\r,\"]/g.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const lines = [header.join(',')];
  for (const r of rows) {
    lines.push(header.map((h) => escape(r[h])).join(','));
  }
  return lines.join('\n');
}

export default function Reports() {
  const { trucks, loading, error } = useTrucksRealtimeNormalized();
  const [busy, setBusy] = useState(false);

  const truckPerformanceRows = useMemo(() => {
    return (trucks || []).map((t) => {
      const trips = Number(t.trip_count ?? t.tripsCount ?? 0) || 0;
      const weight = Number(t.load_cell_weight ?? 0) || 0;
      const status = t.status || '—';
      return {
        truckId: t.id,
        truckNumber: t.vehicleNumber || t.truckId,
        status,
        trips,
        loadWeightTons: weight,
        driver: t.driverName || '—',
        driverAttendance:
          typeof t.driver_attendance === 'boolean'
            ? t.driver_attendance
              ? 'Present'
              : 'Absent'
            : t.driver_attendance ?? '—',
        lastTimestamp: t.timestamp ?? '—',
      };
    });
  }, [trucks]);

  const driverActivityRows = useMemo(() => {
    return (trucks || []).map((t) => {
      const attendance = t.driver_attendance;
      const attendanceLabel =
        attendance === true
          ? 'Present'
          : attendance === false
            ? 'Absent'
            : attendance
              ? String(attendance)
              : '—';

      return {
        driverName: t.driverName || '—',
        truckNumber: t.vehicleNumber || t.truckId,
        status: t.status || '—',
        attendance: attendanceLabel,
        lastHeartbeat: t.timestamp ?? '—',
      };
    });
  }, [trucks]);

  async function exportCsv(kind) {
    setBusy(true);
    try {
      const rows = kind === 'truck_perf' ? truckPerformanceRows : driverActivityRows;
      const csv = toCsv(rows);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      downloadBlob(
        kind === 'truck_perf' ? 'truck_performance_report.csv' : 'driver_activity_report.csv',
        blob
      );
    } finally {
      setBusy(false);
    }
  }

  async function exportPdf(kind) {
    setBusy(true);
    try {
      const rows = kind === 'truck_perf' ? truckPerformanceRows : driverActivityRows;
      const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

      const title = kind === 'truck_perf' ? 'Truck Performance Report' : 'Driver Activity Report';
      doc.setFontSize(16);
      doc.text(title, 40, 40);
      doc.setFontSize(10);
      doc.text('Generated from current realtime snapshot', 40, 60);

      const limit = Math.min(20, rows.length);
      const colKeys = Object.keys(rows[0] || {});
      const startY = 80;
      const lineH = 14;

      for (let i = 0; i < limit; i++) {
        const r = rows[i];
        const line = colKeys.map((k) => `${k}: ${r[k]}`).join(' | ');
        const y = startY + i * lineH;
        doc.text(line, 40, y, { maxWidth: 520 });
      }

      doc.save(kind === 'truck_perf' ? 'truck_performance_report.pdf' : 'driver_activity_report.pdf');
    } finally {
      setBusy(false);
    }
  }

  const hasRows = (trucks || []).length > 0;

  if (loading) {
    return (
      <PageShell
        title="Report Export"
        subtitle="Export CSV + PDF reports from live snapshot"
        right={<LiveIndicator live={false} labelLive="LIVE" label="Syncing..." />}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {Array.from({ length: 2 }).map((_, i) => (
            <Panel key={i} className="p-4 md:p-6">
              <div className="h-6 w-1/2 bg-slate-700/70 rounded mb-4 animate-skeleton-shimmer" />
              <div className="h-4 w-2/3 bg-slate-700/70 rounded mb-4 animate-skeleton-shimmer" />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="h-10 bg-slate-700/50 rounded-xl animate-skeleton-shimmer" />
                <div className="h-10 bg-slate-700/50 rounded-xl animate-skeleton-shimmer" />
              </div>
            </Panel>
          ))}
        </div>
      </PageShell>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-red-400 bg-slate-800/50 border border-red-500/30 rounded-2xl p-6">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <PageShell
      title="Report Export"
      subtitle="Export CSV + PDF reports from live snapshot"
      right={
        <LiveIndicator
          live={hasRows}
          labelLive="LIVE"
          label={hasRows ? 'Snapshot ready' : 'Syncing...'}
        />
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Panel className="p-4 md:p-6">
          <div className="text-white font-semibold">Truck performance report</div>
          <div className="text-slate-400 text-sm mt-1">Trips + load weight + status</div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              disabled={busy || !hasRows}
              onClick={() => exportCsv('truck_perf')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] disabled:opacity-50 text-white transition-all"
            >
              {busy ? 'Preparing…' : 'Export CSV'}
            </button>
            <button
              disabled={busy || !hasRows}
              onClick={() => exportPdf('truck_perf')}
              className="px-4 py-2 rounded-xl bg-slate-900/70 hover:bg-slate-900 active:scale-[0.99] text-white border border-slate-700 disabled:opacity-50 transition-all"
            >
              {busy ? 'Preparing…' : 'Export PDF'}
            </button>
          </div>
        </Panel>

        <Panel className="p-4 md:p-6">
          <div className="text-white font-semibold">Driver activity report</div>
          <div className="text-slate-400 text-sm mt-1">Attendance + last heartbeat</div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              disabled={busy || !hasRows}
              onClick={() => exportCsv('driver_act')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] disabled:opacity-50 text-white transition-all"
            >
              {busy ? 'Preparing…' : 'Export CSV'}
            </button>
            <button
              disabled={busy || !hasRows}
              onClick={() => exportPdf('driver_act')}
              className="px-4 py-2 rounded-xl bg-slate-900/70 hover:bg-slate-900 active:scale-[0.99] text-white border border-slate-700 disabled:opacity-50 transition-all"
            >
              {busy ? 'Preparing…' : 'Export PDF'}
            </button>
          </div>
        </Panel>
      </div>
    </PageShell>
  );
}

