import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
} from 'lucide-react';
import { formatIstDateTime } from '../adminApi';

export default function RegistrationsView({
  registrations = [],
  loading,
  filters,
  onFilterChange,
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

  const hasActiveFilters =
    Boolean(filters.q) ||
    filters.verificationStatus !== 'all' ||
    filters.registrationStatus !== 'active' ||
    Boolean(filters.from) ||
    Boolean(filters.to);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-5"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-slate-400">
            PARTICIPANT RECORDS
          </div>
          <h1
            className="text-[28px] sm:text-[32px] font-extrabold tracking-tight text-slate-900 mt-1 font-display"
            style={{ color: '#0F172A' }}
          >
            Registration Management
          </h1>
          <p className="text-[13.5px] text-slate-500 mt-0.5">
            Search, review and manage HIVE 2K27 teams.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <motion.button
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onOpenNewModal}
            className="h-10 px-4 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#4F46E5] hover:opacity-95 text-white preserve-white text-[13px] font-semibold shadow-[0_8px_22px_-6px_rgba(37,99,235,0.48)] flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Registration</span>
          </motion.button>

          <motion.button
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onOpenExportModal}
            className="h-10 px-4 rounded-xl bg-white hover:bg-sky-50/70 hover:border-sky-300 hover:text-[#0284C7] border border-slate-200/90 text-[13px] font-semibold text-slate-700 shadow-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Export to Excel</span>
          </motion.button>
        </div>
      </div>

      {/* Filter Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onApplyFilters();
        }}
        className="rounded-2xl bg-white/95 border border-slate-200/75 p-3.5 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.06)] flex flex-wrap items-center gap-2.5"
      >
        {/* Search Input */}
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={filters.q}
            onChange={(e) => onFilterChange('q', e.target.value)}
            placeholder="Search ticket, team or email..."
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-slate-50/80 focus:bg-white border border-slate-200/80 text-[13px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10"
          />
        </div>

        {/* Verification Filter */}
        <select
          value={filters.verificationStatus}
          onChange={(e) => onFilterChange('verificationStatus', e.target.value)}
          className="h-9 px-3 rounded-xl bg-white border border-slate-200/90 text-[12.5px] font-medium text-slate-700 focus:outline-none focus:border-indigo-400 cursor-pointer"
        >
          <option value="all">All verification</option>
          <option value="pending">Pending</option>
          <option value="verified">Verified</option>
        </select>

        {/* Registration Status Filter */}
        <select
          value={filters.registrationStatus}
          onChange={(e) => onFilterChange('registrationStatus', e.target.value)}
          className="h-9 px-3 rounded-xl bg-white border border-slate-200/90 text-[12.5px] font-medium text-slate-700 focus:outline-none focus:border-indigo-400 cursor-pointer"
        >
          <option value="active">Active</option>
          <option value="cancelled">Cancelled</option>
          <option value="all">All status</option>
        </select>

        {/* Date Range */}
        <input
          type="date"
          value={filters.from}
          onChange={(e) => onFilterChange('from', e.target.value)}
          aria-label="From date"
          className="h-9 px-3 rounded-xl bg-white border border-slate-200/90 text-[12.5px] font-medium text-slate-700 focus:outline-none focus:border-indigo-400"
        />
        <input
          type="date"
          value={filters.to}
          onChange={(e) => onFilterChange('to', e.target.value)}
          aria-label="To date"
          className="h-9 px-3 rounded-xl bg-white border border-slate-200/90 text-[12.5px] font-medium text-slate-700 focus:outline-none focus:border-indigo-400"
        />

        <button
          type="submit"
          className="h-9 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-[12.5px] font-semibold text-slate-700 shadow-xs transition-colors cursor-pointer"
        >
          Apply
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="h-9 px-2.5 rounded-xl text-[12px] font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 flex items-center gap-1 transition-colors cursor-pointer"
            title="Clear filters"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </form>

      {/* Table Card */}
      <div className="rounded-[22px] bg-white/95 border border-slate-200/75 shadow-[0_12px_34px_-14px_rgba(15,23,42,0.08)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1060px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/40">
                <th className="py-3.5 pl-5 pr-2 w-10">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    className="w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                </th>
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  TICKET ID
                </th>
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  REGISTRATION DATE &amp; TIME
                </th>
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  TEAM NAME
                </th>
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  TEAM LEADER
                </th>
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  EMAIL / PHONE
                </th>
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400 text-center">
                  SIZE
                </th>
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  COLLEGE
                </th>
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  VERIFICATION
                </th>
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  REGISTRATION
                </th>
                <th className="py-3.5 pl-3 pr-5 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400 text-right">
                  ACTIONS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/90 text-[12.5px]">
              {loading ? (
                <tr>
                  <td colSpan={11} className="py-16 text-center text-slate-400">
                    <div className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                      <span>Loading registrations...</span>
                    </div>
                  </td>
                </tr>
              ) : registrations.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-16 text-center">
                    <p className="text-sm font-semibold text-slate-600">
                      No registrations match the current filters.
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Try clearing your search or click + Add Registration to add a team.
                    </p>
                  </td>
                </tr>
              ) : (
                registrations.map((rec, idx) => {
                  const rowId = rec._id || rec.ticketId;
                  const isVerified = rec.verificationStatus === 'verified';
                  const isCancelled = rec.registrationStatus === 'cancelled';
                  const isBusy = actionLoadingId === rowId;

                  return (
                    <motion.tr
                      key={rowId}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(idx * 0.02, 0.25), duration: 0.22 }}
                      className="hover:bg-slate-50/75 transition-colors"
                    >
                      <td className="py-3.5 pl-5 pr-2">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(rowId)}
                          onChange={() => toggleSelectOne(rowId)}
                          className="w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                        />
                      </td>
                      <td className="py-3.5 px-3 font-mono text-[11.5px] font-semibold whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onViewDetails(rec)}
                          className="text-[#0284C7] hover:text-[#4F46E5] hover:underline cursor-pointer transition-colors"
                        >
                          {rec.ticketId}
                        </button>
                      </td>
                      <td className="py-3.5 px-3 text-slate-500 whitespace-nowrap text-[12px]">
                        {formatIstDateTime(rec.createdAt)}
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-slate-900">
                        {rec.teamName}
                      </td>
                      <td className="py-3.5 px-3 text-slate-600">
                        {rec.teamLeadName}
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="text-slate-700 font-medium text-[12px] leading-tight">
                          {rec.teamLeadEmail || rec.email}
                        </div>
                        <div className="text-slate-400 text-[11px] mt-0.5 tabular-nums">
                          {rec.teamLeadPhone}
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-center font-semibold text-slate-700 tabular-nums">
                        {rec.teamSize}
                      </td>
                      <td className="py-3.5 px-3 text-slate-500 max-w-[180px] truncate" title={rec.collegeName}>
                        {rec.collegeName}
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            onToggleVerification(rec, isVerified ? 'pending' : 'verified')
                          }
                          title="Click to toggle verification status"
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                            isVerified
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 hover:bg-emerald-100'
                              : 'bg-amber-50 text-amber-700 border border-amber-200/80 hover:bg-amber-100'
                          }`}
                        >
                          {isVerified ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          <span>{isVerified ? 'Verified' : 'Pending'}</span>
                        </motion.button>
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            isCancelled
                              ? 'bg-rose-50 text-rose-700 border border-rose-200/80'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                          }`}
                        >
                          {isCancelled ? 'Cancelled' : 'Submitted'}
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <motion.button
                            whileHover={{ scale: 1.12 }}
                            whileTap={{ scale: 0.92 }}
                            type="button"
                            onClick={() => onViewDetails(rec)}
                            title="View details"
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#0284C7] hover:bg-sky-50 transition-colors cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </motion.button>

                          {!isCancelled ? (
                            <motion.button
                              whileHover={{ scale: 1.12 }}
                              whileTap={{ scale: 0.92 }}
                              type="button"
                              disabled={isBusy}
                              onClick={() => onRequestCancel(rec)}
                              title="Cancel registration"
                              className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            >
                              <Ban className="w-4 h-4" />
                            </motion.button>
                          ) : (
                            <motion.button
                              whileHover={{ scale: 1.12 }}
                              whileTap={{ scale: 0.92 }}
                              type="button"
                              disabled={isBusy}
                              onClick={() => onRestoreRegistration(rec)}
                              title="Restore registration"
                              className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                            >
                              <RotateCcw className="w-4 h-4" />
                            </motion.button>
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
