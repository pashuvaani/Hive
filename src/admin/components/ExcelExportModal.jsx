import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, FileSpreadsheet, Download, Loader2, Calendar } from 'lucide-react';
import { adminApi, getTodayIstDateString, getOffsetIstDateString } from '../adminApi';

export default function ExcelExportModal({
  open,
  onClose,
  defaultFrom = '',
  defaultTo = '',
  defaultRegistrationStatus = 'all',
  defaultVerificationStatus = 'all',
  onExported,
}) {
  const [from, setFrom] = useState(defaultFrom);
  const [to, setTo] = useState(defaultTo);
  const [registrationStatus, setRegistrationStatus] = useState(defaultRegistrationStatus || 'all');
  const [verificationStatus, setVerificationStatus] = useState(defaultVerificationStatus || 'all');
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const applyPreset = (type) => {
    const today = getTodayIstDateString();
    if (type === 'today') {
      setFrom(today);
      setTo(today);
    } else if (type === '7d') {
      setFrom(getOffsetIstDateString(-6));
      setTo(today);
    } else if (type === '30d') {
      setFrom(getOffsetIstDateString(-29));
      setTo(today);
    } else if (type === 'all') {
      setFrom('');
      setTo('');
    }
  };

  const handleDownload = async (e) => {
    e.preventDefault();
    setError('');

    if (from && to && from > to) {
      setError('"From Date" cannot be after "To Date".');
      return;
    }

    setDownloading(true);
    try {
      const filename = await adminApi.downloadExcel({
        from,
        to,
        registrationStatus,
        verificationStatus,
      });
      onExported?.(filename);
      onClose();
    } catch (err) {
      setError(err.message || 'Excel export failed.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-[24px] bg-white border border-slate-200/80 shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-600 flex items-center justify-center">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <div>
              <h2
                className="text-base font-extrabold text-slate-900 font-display"
                style={{ color: '#0F172A' }}
              >
                Export to Excel (.xlsx)
              </h2>
              <p className="text-[11.5px] text-slate-400">
                Download registrations from a specific date range
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleDownload} className="p-6 space-y-4">
          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          {/* Quick Presets */}
          <div>
            <span className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Quick Date Presets
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'today', label: 'Today' },
                { id: '7d', label: 'Last 7d' },
                { id: '30d', label: 'Last 30d' },
                { id: 'all', label: 'All Dates' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p.id)}
                  className="py-1.5 rounded-lg bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200/80 text-[11.5px] font-semibold text-slate-600 transition-colors cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* From Date -> To Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 mb-1">
                <Calendar className="w-3 h-3 text-slate-400" />
                <span>From Date</span>
              </label>
              <input
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full h-9 px-3 rounded-xl bg-slate-50/80 focus:bg-white border border-slate-200 text-[12.5px] font-medium text-slate-800 focus:outline-none focus:border-indigo-400"
              />
            </div>
            <div>
              <label className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 mb-1">
                <Calendar className="w-3 h-3 text-slate-400" />
                <span>To Date</span>
              </label>
              <input
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full h-9 px-3 rounded-xl bg-slate-50/80 focus:bg-white border border-slate-200 text-[12.5px] font-medium text-slate-800 focus:outline-none focus:border-indigo-400"
              />
            </div>
          </div>

          {/* Status Filters */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Registration Status
              </label>
              <select
                value={registrationStatus}
                onChange={(e) => setRegistrationStatus(e.target.value)}
                className="w-full h-9 px-3 rounded-xl bg-slate-50/80 border border-slate-200 text-[12.5px] font-medium text-slate-800 focus:outline-none focus:border-indigo-400"
              >
                <option value="all">All (Active + Cancelled)</option>
                <option value="active">Active (Submitted)</option>
                <option value="cancelled">Cancelled Only</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Verification Status
              </label>
              <select
                value={verificationStatus}
                onChange={(e) => setVerificationStatus(e.target.value)}
                className="w-full h-9 px-3 rounded-xl bg-slate-50/80 border border-slate-200 text-[12.5px] font-medium text-slate-800 focus:outline-none focus:border-indigo-400"
              >
                <option value="all">All Verification</option>
                <option value="verified">Verified Only</option>
                <option value="pending">Pending Only</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={downloading}
              className="h-9 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white preserve-white text-xs font-semibold shadow-sm flex items-center gap-1.5 cursor-pointer disabled:opacity-70"
            >
              {downloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>Download Excel</span>
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
