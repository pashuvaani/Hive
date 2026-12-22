import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Download,
  Search,
  Eye,
  Ban,
  RotateCcw,
  CheckCircle2,
  Clock,
  Loader2,
  X,
  Users,
} from 'lucide-react';
import { formatIstDateTime } from '../adminApi';
import { formatIndianMobileWithHyphen } from '../../utils/registrationValidation';

export default function RegistrationsView({
  registrations = [],
  loading,
  filters,
  onFilterChange,
  onApplyPresetFilter,
  onApplyFilters,
  onResetFilters,
  onOpenNewModal,
  onOpenExportModal,
  onViewDetails,
  onToggleVerification,
  onRequestCancel,
  onRestoreRegistration,
  actionLoadingId,
  searchInputRef,
}) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkBusy, setBulkBusy] = useState(false);

  const allSelected =
    registrations.length > 0 &&
    registrations.every((r) => selectedIds.includes(r._id || r.ticketId));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(registrations.map((r) => r._id || r.ticketId));
    }
  };

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkVerify = async () => {
    const targets = registrations.filter(
      (r) =>
        selectedIds.includes(r._id || r.ticketId) &&
        r.verificationStatus !== 'verified'
    );
    if (targets.length === 0) {
      setSelectedIds([]);
      return;
    }
    setBulkBusy(true);
    try {
      for (const rec of targets) {
        await onToggleVerification(rec, 'verified');
      }
      setSelectedIds([]);
    } finally {
      setBulkBusy(false);
    }
  };

  const hasActiveFilters =
    Boolean(filters.q) ||
    filters.verificationStatus !== 'all' ||
    filters.registrationStatus !== 'active' ||
    Boolean(filters.from) ||
    Boolean(filters.to);

  const activePreset =
    filters.registrationStatus === 'cancelled'
      ? 'cancelled'
      : filters.registrationStatus === 'all' && filters.verificationStatus === 'all'
      ? 'all'
      : filters.registrationStatus === 'active' && filters.verificationStatus === 'pending'
      ? 'pending'
      : filters.registrationStatus === 'active' && filters.verificationStatus === 'verified'
      ? 'verified'
      : filters.registrationStatus === 'active' && filters.verificationStatus === 'all'
      ? 'active'
      : 'custom';

  const presetTabs = [
    { id: 'active', label: 'All Active', reg: 'active', ver: 'all' },
    { id: 'pending', label: 'Pending Review', reg: 'active', ver: 'pending' },
    { id: 'verified', label: 'Verified', reg: 'active', ver: 'verified' },
    { id: 'cancelled', label: 'Cancelled', reg: 'cancelled', ver: 'all' },
    { id: 'all', label: 'All Records', reg: 'all', ver: 'all' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-4"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-[22px] sm:text-[26px] font-extrabold tracking-tight text-white font-display leading-tight">
              Registrations
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[11px] font-bold text-[#00F0FF] tabular-nums">
              {registrations.length}
            </span>
          </div>
          <p className="text-[13px] text-slate-400 mt-0.5">
            Search, verify, inspect, and manage HIVE 2K27 participating squads.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenNewModal}
            className="h-9 px-4 rounded-xl bg-[#00F0FF] hover:bg-[#38BDF8] text-[#080C14] text-[12.5px] font-bold shadow-[0_0_20px_rgba(0,240,255,0.2)] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Registration</span>
          </button>

          <button
            type="button"
            onClick={onOpenExportModal}
            className="h-9 px-3.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 border border-white/[0.1] text-[12.5px] font-semibold text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#00F0FF]" />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Quick View Switcher + Filter Bar */}
      <div className="rounded-2xl bg-[#0F172A] border border-white/[0.08] p-3.5 space-y-3 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)]">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/[0.06]">
          <div className="flex flex-wrap items-center gap-1.5">
            {presetTabs.map((tab) => {
              const isSelected = activePreset === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    if (onApplyPresetFilter) {
                      onApplyPresetFilter({
                        registrationStatus: tab.reg,
                        verificationStatus: tab.ver,
                      });
                    } else {
                      onFilterChange('registrationStatus', tab.reg);
                      onFilterChange('verificationStatus', tab.ver);
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#00F0FF] text-[#080C14] font-bold shadow-[0_0_14px_rgba(0,240,255,0.25)]'
                      : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-2.5 py-1 rounded-lg text-[11.5px] font-semibold text-slate-400 hover:text-white hover:bg-white/[0.06] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onApplyFilters();
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2"
        >
          <div className="relative sm:col-span-2 lg:col-span-5">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={filters.q}
              onChange={(e) => onFilterChange('q', e.target.value)}
              placeholder="Search ticket ID, team, leader, email, or city..."
              className="w-full h-9 pl-9 pr-3 rounded-xl bg-[#080C14] border border-slate-800 text-[12.5px] text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00F0FF]"
            />
          </div>

          <select
            value={filters.verificationStatus}
            onChange={(e) => onFilterChange('verificationStatus', e.target.value)}
            className="h-9 px-3 rounded-xl bg-[#080C14] border border-slate-800 text-[12.5px] font-medium text-slate-200 focus:outline-none focus:border-[#00F0FF] cursor-pointer lg:col-span-2"
          >
            <option value="all">All verification</option>
            <option value="pending">Pending</option>
            <option value="verified">Verified</option>
          </select>

          <input
            type="date"
            value={filters.from}
            onChange={(e) => onFilterChange('from', e.target.value)}
            aria-label="From date"
            className="h-9 px-2.5 rounded-xl bg-[#080C14] border border-slate-800 text-[12px] font-medium text-slate-200 focus:outline-none focus:border-[#00F0FF] [color-scheme:dark] lg:col-span-2"
          />
          <input
            type="date"
            value={filters.to}
            onChange={(e) => onFilterChange('to', e.target.value)}
            aria-label="To date"
            className="h-9 px-2.5 rounded-xl bg-[#080C14] border border-slate-800 text-[12px] font-medium text-slate-200 focus:outline-none focus:border-[#00F0FF] [color-scheme:dark] lg:col-span-2"
          />

          <button
            type="submit"
            className="h-9 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-[12.5px] font-semibold transition-colors cursor-pointer lg:col-span-1"
          >
            Apply
          </button>
        </form>
      </div>

      {/* Bulk Selection Bar */}
      <AnimatePresence>
        {selectedIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-xl bg-[#0F172A] border border-[#00F0FF]/40 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-lg"
          >
            <span className="text-xs font-semibold">
              <span className="text-[#00F0FF] font-bold">{selectedIds.length}</span>{' '}
              {selectedIds.length === 1 ? 'team' : 'teams'} selected
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={bulkBusy}
                onClick={handleBulkVerify}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#080C14] text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
              >
                {bulkBusy ? 'Verifying...' : 'Mark Verified'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
              >
                Clear
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Responsive 7-Column Table Card */}
      <div className="rounded-2xl bg-[#0F172A] border border-white/[0.08] overflow-hidden shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#0B1120]">
                <th className="py-3 pl-4 pr-2 w-10">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    className="w-3.5 h-3.5 rounded border-slate-600 bg-slate-900 text-[#00F0FF] focus:ring-[#00F0FF] cursor-pointer"
                  />
                </th>
                <th className="py-3 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Team &amp; Ticket
                </th>
                <th className="py-3 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Leader &amp; Contact
                </th>
                <th className="py-3 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Campus &amp; Location
                </th>
                <th className="py-3 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Submitted
                </th>
                <th className="py-3 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Status
                </th>
                <th className="py-3 pl-3 pr-4 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-[12.5px]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-14 text-center text-slate-400">
                    <div className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#00F0FF]" />
                      <span>Loading registrations...</span>
                    </div>
                  </td>
                </tr>
              ) : registrations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-14 text-center">
                    <div className="w-11 h-11 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
                      <Users className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-semibold text-slate-200">
                      No registrations match the current filters
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Try clearing your search or click Add Registration to add a team.
                    </p>
                  </td>
                </tr>
              ) : (
                registrations.map((rec, idx) => {
                  const rowId = rec._id || rec.ticketId;
                  const isVerified = rec.verificationStatus === 'verified';
                  const isCancelled = rec.registrationStatus === 'cancelled';
                  const isBusy = actionLoadingId === rowId;
                  const initials = (rec.teamName || 'H')
                    .trim()
                    .slice(0, 2)
                    .toUpperCase();

                  return (
                    <motion.tr
                      key={rowId}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(idx * 0.015, 0.2), duration: 0.2 }}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="py-3 pl-4 pr-2">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(rowId)}
                          onChange={() => toggleSelectOne(rowId)}
                          className="w-3.5 h-3.5 rounded border-slate-600 bg-slate-900 text-[#00F0FF] focus:ring-[#00F0FF] cursor-pointer"
                        />
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/25 text-[#00F0FF] flex items-center justify-center text-[11px] font-extrabold shrink-0">
                            {initials}
                          </span>
                          <div className="min-w-0">
                            <div className="font-semibold text-white leading-tight truncate max-w-[180px]">
                              {rec.teamName}
                            </div>
                            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                              <button
                                type="button"
                                onClick={() => onViewDetails(rec)}
                                className="font-mono text-[10.5px] font-semibold text-[#00F0FF] hover:underline cursor-pointer"
                              >
                                {rec.ticketId}
                              </button>
                              <span className="px-1.5 py-0.2 rounded bg-slate-800 text-[9.5px] font-mono font-semibold text-slate-300">
                                {rec.challengeTrack || 'OPEN'} · {rec.teamSize}M
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-semibold text-slate-200 leading-tight">
                          {rec.teamLeadName}
                        </div>
                        <div className="text-slate-400 text-[11px] mt-0.5 truncate max-w-[190px]">
                          {rec.teamLeadEmail || rec.email}
                        </div>
                        <div className="text-slate-500 text-[11px] tabular-nums">
                          {formatIndianMobileWithHyphen(rec.teamLeadPhone)}
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div
                          className="font-medium text-slate-200 truncate max-w-[200px]"
                          title={rec.collegeName}
                        >
                          {rec.collegeName || '—'}
                        </div>
                        <div className="text-slate-400 text-[11px] mt-0.5 truncate max-w-[200px]">
                          {rec.cityState && rec.cityState !== 'Not Specified'
                            ? rec.cityState
                            : rec.departmentStream || '—'}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-400 whitespace-nowrap text-[11px]">
                        {formatIstDateTime(rec.createdAt)}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <div className="flex flex-col items-start gap-1">
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              onToggleVerification(rec, isVerified ? 'pending' : 'verified')
                            }
                            title="Click to toggle verification status"
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer border ${
                              isVerified
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25'
                                : 'bg-amber-500/15 text-amber-300 border-amber-500/30 hover:bg-amber-500/25'
                            }`}
                          >
                            {isVerified ? (
                              <CheckCircle2 className="w-3 h-3" />
                            ) : (
                              <Clock className="w-3 h-3" />
                            )}
                            <span>{isVerified ? 'Verified' : 'Pending'}</span>
                          </motion.button>
                          {isCancelled && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
                              Cancelled
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 pl-3 pr-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => onViewDetails(rec)}
                            title="View full team details"
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-[#00F0FF] hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {!isCancelled ? (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => onRequestCancel(rec)}
                              title="Cancel registration"
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-400 hover:bg-rose-500/15 transition-colors cursor-pointer"
                            >
                              <Ban className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => onRestoreRegistration(rec)}
                              title="Restore registration"
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/15 transition-colors cursor-pointer"
                            >
                              <RotateCcw className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
