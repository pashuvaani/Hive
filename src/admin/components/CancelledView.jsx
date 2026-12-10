import React from 'react';
import { motion } from 'framer-motion';
import { Eye, RotateCcw, Download, Search, Loader2, ArchiveX } from 'lucide-react';
import { formatIstDateTime } from '../adminApi';

export default function CancelledView({
  registrations = [],
  loading,
  searchQuery,
  onSearchChange,
  onApplySearch,
  onViewDetails,
  onRestoreRegistration,
  onOpenExportModal,
  actionLoadingId,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-slate-400">
            ARCHIVE &amp; RESTORE
          </div>
          <h1
            className="text-[28px] sm:text-[32px] font-extrabold tracking-tight text-slate-900 mt-1 font-display"
            style={{ color: '#0F172A' }}
          >
            Cancelled Registrations
          </h1>
          <p className="text-[13.5px] text-slate-500 mt-0.5">
            Inspect cancelled team entries or restore them back to active registrations.
          </p>
        </div>

        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={onOpenExportModal}
          className="h-10 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-[13px] font-semibold text-slate-700 shadow-xs flex items-center gap-2 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-slate-500" />
          <span>Export to Excel</span>
        </motion.button>
      </div>

      {/* Search bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onApplySearch();
        }}
        className="rounded-2xl bg-white/95 border border-slate-200/75 p-3.5 shadow-xs flex items-center gap-2.5"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search cancelled ticket, team or email..."
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-slate-50/80 focus:bg-white border border-slate-200/80 text-[13px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400"
          />
        </div>
        <button
          type="submit"
          className="h-9 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-[12.5px] font-semibold text-slate-700 cursor-pointer"
        >
          Search
        </button>
      </form>

      {/* Table */}
      <div className="rounded-[22px] bg-white/95 border border-slate-200/75 shadow-[0_12px_34px_-14px_rgba(15,23,42,0.08)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[920px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/40">
                <th className="py-3.5 pl-5 pr-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  TICKET ID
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
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  CANCELLED AT
                </th>
                <th className="py-3.5 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  REASON
                </th>
                <th className="py-3.5 pl-3 pr-5 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400 text-right">
                  ACTIONS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/90 text-[12.5px]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-slate-400">
                    <div className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                      <span>Loading cancelled registrations...</span>
                    </div>
                  </td>
                </tr>
              ) : registrations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center">
                    <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                      <ArchiveX className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-semibold text-slate-600">
                      No cancelled registrations found
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Teams cancelled from Registration Management will appear here.
                    </p>
                  </td>
                </tr>
              ) : (
                registrations.map((rec) => {
                  const rowId = rec._id || rec.ticketId;
                  const isBusy = actionLoadingId === rowId;
                  return (
                    <tr key={rowId} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 pl-5 pr-3 font-mono text-[11.5px] font-semibold">
                        <button
                          type="button"
                          onClick={() => onViewDetails(rec)}
                          className="text-[#5B4CE2] hover:underline cursor-pointer"
                        >
                          {rec.ticketId}
                        </button>
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-slate-900">
                        {rec.teamName}
                      </td>
                      <td className="py-3.5 px-3 text-slate-600">{rec.teamLeadName}</td>
                      <td className="py-3.5 px-3">
                        <div className="text-slate-700 font-medium text-[12px]">
                          {rec.teamLeadEmail || rec.email}
                        </div>
                        <div className="text-slate-400 text-[11px]">{rec.teamLeadPhone}</div>
                      </td>
                      <td className="py-3.5 px-3 text-slate-500 text-[12px] whitespace-nowrap">
                        {formatIstDateTime(rec.cancelledAt || rec.updatedAt)}
                      </td>
                      <td className="py-3.5 px-3 text-slate-500 max-w-[200px] truncate">
                        {rec.cancelReason || 'Cancelled by Admin'}
                      </td>
                      <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onViewDetails(rec)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 cursor-pointer"
                            title="View details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => onRestoreRegistration(rec)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[11.5px] font-semibold transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Restore</span>
                          </button>
                        </div>
                      </td>
                    </tr>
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
