import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  CheckCircle2,
  Clock,
  CalendarDays,
  Ban,
  Activity,
  ArrowRight,
  Plus,
  Eye,
} from 'lucide-react';
import { DailyTrendsChart, StatusDonutChart } from './AdminCharts';
import { formatIstDateTime } from '../adminApi';

export default function DashboardView({
  data,
  loading,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  onApplyRange,
  onNavigateTab,
  recentRegistrations = [],
  onViewDetails,
  onOpenNewModal,
}) {
  const stats = data?.stats || {
    total: 0,
    verified: 0,
    pending: 0,
    today: 0,
    cancelled: 0,
    active: 0,
  };

  const verification = data?.verificationBreakdown || {
    totalActive: 0,
    verified: 0,
    pending: 0,
    verifiedPct: 0,
    pendingPct: 0,
  };

  const recentList = recentRegistrations.slice(0, 4);

  const kpiCards = [
    {
      label: 'Total Teams',
      value: stats.total,
      sub: `${stats.active ?? Math.max(0, stats.total - stats.cancelled)} active squads`,
      icon: Users,
      topAccent: 'from-[#00F0FF] to-[#38BDF8]',
      iconBg: 'bg-[#00F0FF]/10 border-[#00F0FF]/25 text-[#00F0FF]',
      onClick: () => onNavigateTab('registrations'),
    },
    {
      label: 'Verified',
      value: stats.verified,
      sub: `${verification.verifiedPct}% of active`,
      icon: CheckCircle2,
      topAccent: 'from-emerald-400 to-teal-400',
      iconBg: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400',
      onClick: () => onNavigateTab('registrations'),
    },
    {
      label: 'Pending Review',
      value: stats.pending,
      sub: stats.pending > 0 ? 'Open review queue →' : 'All caught up',
      highlightSub: stats.pending > 0,
      icon: Clock,
      topAccent: 'from-amber-400 to-orange-400',
      iconBg: 'bg-amber-500/10 border-amber-500/25 text-amber-400',
      onClick: () => onNavigateTab('registrations'),
    },
    {
      label: 'Today (IST)',
      value: stats.today,
      sub: 'Submitted today',
      icon: CalendarDays,
      topAccent: 'from-[#818CF8] to-violet-400',
      iconBg: 'bg-[#818CF8]/10 border-[#818CF8]/25 text-[#818CF8]',
      onClick: () => onNavigateTab('registrations'),
    },
    {
      label: 'Cancelled',
      value: stats.cancelled,
      sub: 'Archived entries',
      icon: Ban,
      topAccent: 'from-rose-400 to-pink-500',
      iconBg: 'bg-rose-500/10 border-rose-500/25 text-rose-400',
      onClick: () => onNavigateTab('cancelled'),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-5"
    >
      {/* Header + Controls Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div>
          <h1 className="text-[22px] sm:text-[26px] font-extrabold tracking-tight text-white font-display leading-tight">
            Dashboard overview
          </h1>
          <p className="text-[13px] text-slate-400 mt-0.5">
            Live participant metrics, daily trends, and verification queue.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onApplyRange();
            }}
            className="flex flex-wrap items-center gap-1.5 bg-[#0F172A] border border-white/[0.08] rounded-xl p-1"
          >
            <input
              type="date"
              value={fromDate}
              onChange={(e) => onFromDateChange(e.target.value)}
              aria-label="From date"
              className="h-8 px-2.5 rounded-lg bg-[#080C14] border border-slate-800 focus:border-[#00F0FF] text-[12px] font-medium text-slate-200 focus:outline-none [color-scheme:dark]"
            />
            <span className="text-slate-600 text-xs">–</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => onToDateChange(e.target.value)}
              aria-label="To date"
              className="h-8 px-2.5 rounded-lg bg-[#080C14] border border-slate-800 focus:border-[#00F0FF] text-[12px] font-medium text-slate-200 focus:outline-none [color-scheme:dark]"
            />
            <button
              type="submit"
              disabled={loading}
              className="h-8 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-[12px] font-semibold text-slate-100 transition-colors cursor-pointer"
            >
              {loading ? '...' : 'Apply'}
            </button>
          </form>

          {onOpenNewModal && (
            <button
              type="button"
              onClick={onOpenNewModal}
              className="h-10 px-4 rounded-xl bg-[#00F0FF] hover:bg-[#38BDF8] text-[#080C14] text-[12.5px] font-bold shadow-[0_0_20px_rgba(0,240,255,0.2)] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Team</span>
            </button>
          )}
        </div>
      </div>

      {/* 5 Clean KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3.5">
        {kpiCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.label}
              type="button"
              onClick={card.onClick}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03, duration: 0.25 }}
              whileHover={{ y: -2, transition: { duration: 0.14 } }}
              className="group relative overflow-hidden text-left rounded-2xl bg-[#0F172A] border border-white/[0.08] hover:border-[#00F0FF]/40 p-4 transition-all cursor-pointer shadow-[0_8px_24px_-12px_rgba(0,0,0,0.65)]"
            >
              <span
                className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${card.topAccent} opacity-80`}
              />
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {card.label}
                </span>
                <span
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${card.iconBg}`}
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                </span>
              </div>

              <div className="mt-3 flex flex-col gap-1">
                <span className="text-[28px] font-extrabold text-white leading-none font-display tabular-nums">
                  {card.value}
                </span>
                <span
                  className={`text-[11.5px] font-semibold truncate ${
                    card.highlightSub
                      ? 'text-amber-300 group-hover:text-amber-200'
                      : 'text-slate-400'
                  }`}
                >
                  {card.sub}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Daily Registration Trends */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.28 }}
          className="lg:col-span-8 rounded-2xl bg-[#0F172A] border border-white/[0.08] p-5 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)]"
        >
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/25 flex items-center justify-center text-[#00F0FF]">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-[14.5px] font-bold text-white leading-tight">
                  Daily registration trends
                </h2>
                <p className="text-[11.5px] text-slate-400">
                  Submissions grouped by India Standard Time
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#080C14] border border-white/[0.08] text-[11px] font-semibold text-slate-300">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF]" />
              <span>Teams</span>
            </div>
          </div>

          <DailyTrendsChart data={data?.dailyTrends || []} heightPx={225} />
        </motion.div>

        {/* Verification Status Donut */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.28 }}
          className="lg:col-span-4 rounded-2xl bg-[#0F172A] border border-white/[0.08] p-5 flex flex-col justify-between shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)]"
        >
          <div>
            <h2 className="text-[14.5px] font-bold text-white leading-tight">
              Verification status
            </h2>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              Verified vs pending active squads
            </p>
          </div>

          <StatusDonutChart
            total={verification.totalActive}
            centerSubtitle="active teams"
            segments={[
              {
                label: 'Verified',
                value: verification.verified,
                pct: verification.verifiedPct,
                color: '#10B981',
              },
              {
                label: 'Pending',
                value: verification.pending,
                pct: verification.pendingPct,
                color: '#F59E0B',
              },
            ]}
          />
        </motion.div>
      </div>

      {/* Compact Recent Registrations Strip (up to 4 cards) */}
      <div className="rounded-2xl bg-[#0F172A] border border-white/[0.08] p-4 sm:p-5 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)] space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-[14.5px] font-bold text-white leading-tight">
              Recent submissions
            </h2>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              Latest teams awaiting or cleared for HIVE 2K27
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('registrations')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080C14] hover:bg-slate-800 border border-white/[0.08] text-xs font-semibold text-[#00F0FF] transition-colors cursor-pointer"
          >
            <span>Manage all</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentList.length === 0 ? (
          <div className="py-6 text-center text-xs text-slate-400 rounded-xl bg-[#080C14]/60 border border-dashed border-slate-800">
            No registrations recorded yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {recentList.map((rec) => {
              const isVerified = rec.verificationStatus === 'verified';
              return (
                <div
                  key={rec._id || rec.ticketId}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#080C14]/75 border border-white/[0.06] hover:border-[#00F0FF]/35 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-white truncate">
                        {rec.teamName}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-[#0F172A] border border-white/10 font-mono text-[10px] text-[#00F0FF] shrink-0">
                        {rec.ticketId}
                      </span>
                    </div>
                    <div className="text-[11.5px] text-slate-400 truncate mt-0.5">
                      {rec.teamLeadName} · {rec.collegeName || '—'}
                      {rec.cityState && rec.cityState !== 'Not Specified'
                        ? ` (${rec.cityState})`
                        : ''}
                    </div>
                    <div className="text-[10.5px] text-slate-500 mt-0.5">
                      {formatIstDateTime(rec.createdAt)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold border ${
                        isVerified
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {isVerified ? 'Verified' : 'Pending'}
                    </span>
                    {onViewDetails && (
                      <button
                        type="button"
                        onClick={() => onViewDetails(rec)}
                        className="w-8 h-8 rounded-lg bg-[#0F172A] hover:bg-slate-800 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00F0FF] transition-colors cursor-pointer"
                        title="Inspect team"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
