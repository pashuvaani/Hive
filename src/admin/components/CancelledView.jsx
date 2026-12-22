import React from 'react';
import { motion } from 'framer-motion';
import { Eye, RotateCcw, Download, Search, Loader2, ArchiveX } from 'lucide-react';
import { formatIstDateTime } from '../adminApi';
import { formatIndianMobileWithHyphen } from '../../utils/registrationValidation';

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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-[22px] sm:text-[26px] font-extrabold tracking-tight text-white font-display leading-tight">
              Cancelled Registrations
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-[11px] font-bold text-rose-300 tabular-nums">
              {registrations.length}
            </span>
          </div>
          <p className="text-[13px] text-slate-400 mt-0.5">
            Inspect cancelled team entries or restore them back to active registrations.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenExportModal}
          className="h-9 px-3.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 border border-slate-700 text-[12.5px] font-semibold text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-[#00F0FF]" />
          <span>Export Excel</span>
        </button>
      </div>

      {/* Search bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onApplySearch();
        }}
        className="rounded-2xl bg-[#0F172A]/95 border border-slate-800 p-3 flex items-center gap-2.5"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search cancelled ticket, team or email..."
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-[#080C14] border border-slate-800 text-[13px] text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00F0FF]"
          />
        </div>
        <button
          type="submit"
          className="h-9 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-[12.5px] font-semibold cursor-pointer transition-colors"
        >
          Search
        </button>
      </form>

      {/* Table */}
      <div className="rounded-2xl bg-[#0F172A] border border-white/[0.08] overflow-hidden shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#0B1120]">
                <th className="py-3 pl-5 pr-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Ticket ID
                </th>
                <th className="py-3 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Team Name
                </th>
                <th className="py-3 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Team Leader
                </th>
                <th className="py-3 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Email / Phone
                </th>
                <th className="py-3 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Cancelled At
                </th>
                <th className="py-3 px-3 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400">
                  Reason
                </th>
                <th className="py-3 pl-3 pr-5 text-[10.5px] font-bold tracking-[0.08em] uppercase text-slate-400 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-[12.5px]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-14 text-center text-slate-400">
                    <div className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#00F0FF]" />
                      <span>Loading cancelled registrations...</span>
                    </div>
                  </td>
                </tr>
              ) : registrations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-14 text-center">
                    <div className="w-11 h-11 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
                      <ArchiveX className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-semibold text-slate-200">
                      No cancelled registrations found
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Teams cancelled from Registration Management will appear here.
                    </p>
                  </td>
                </tr>
              ) : (
                registrations.map((rec) => {
                  const rowId = rec._id || rec.ticketId;
                  const isBusy = actionLoadingId === rowId;
                  return (
                    <tr key={rowId} className="hover:bg-slate-800/45 transition-colors">
                      <td className="py-3 pl-5 pr-3 font-mono text-[11.5px] font-semibold">
                        <button
                          type="button"
                          onClick={() => onViewDetails(rec)}
                          className="text-[#00F0FF] hover:underline cursor-pointer"
                        >
                          {rec.ticketId}
                        </button>
                      </td>
                      <td className="py-3 px-3 font-semibold text-white">
                        {rec.teamName}
                      </td>
                      <td className="py-3 px-3 text-slate-300">{rec.teamLeadName}</td>
                      <td className="py-3 px-3">
                        <div className="text-slate-200 font-medium text-[12px]">
                          {rec.teamLeadEmail || rec.email}
                        </div>
                        <div className="text-slate-500 text-[11px]">{formatIndianMobileWithHyphen(rec.teamLeadPhone)}</div>
                      </td>
                      <td className="py-3 px-3 text-slate-400 text-[12px] whitespace-nowrap">
                        {formatIstDateTime(rec.cancelledAt || rec.updatedAt)}
                      </td>
                      <td className="py-3 px-3 text-slate-400 max-w-[200px] truncate">
                        {rec.cancelReason || 'Cancelled by Admin'}
                      </td>
                      <td className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onViewDetails(rec)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-[#00F0FF] hover:bg-slate-800 cursor-pointer"
                            title="View details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => onRestoreRegistration(rec)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-[11.5px] font-semibold transition-colors cursor-pointer"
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
