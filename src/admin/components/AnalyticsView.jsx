import React from 'react';
import { motion } from 'framer-motion';
import { Activity, TrendingUp, CheckCircle2, Ban } from 'lucide-react';
import { DailyTrendsChart, StatusDonutChart } from './AdminCharts';

export default function AnalyticsView({
  data,
  loading,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  onApplyRange,
}) {
  const verification = data?.verificationBreakdown || {
    totalActive: 0,
    verified: 0,
    pending: 0,
    verifiedPct: 0,
    pendingPct: 0,
  };

  const registration = data?.registrationBreakdown || {
    total: 0,
    active: 0,
    cancelled: 0,
    activePct: 0,
    cancelledPct: 0,
  };

  const trends = data?.dailyTrends || [];
  const windowTotal = trends.reduce((sum, d) => sum + (d.count || 0), 0);
  const peakDay = trends.reduce(
    (best, d) => ((d.count || 0) > (best?.count || 0) ? d : best),
    null
  );

  const summaryCards = [
    {
      label: 'Window Submissions',
      value: windowTotal,
      sub: `${trends.length} days tracked`,
      icon: Activity,
      tone: 'bg-[#00F0FF]/10 text-[#00F0FF] border-[#00F0FF]/25',
    },
    {
      label: 'Peak Single Day',
      value: peakDay ? peakDay.count : 0,
      sub: peakDay ? peakDay.label : 'No activity yet',
      icon: TrendingUp,
      tone: 'bg-[#818CF8]/10 text-[#818CF8] border-[#818CF8]/25',
    },
    {
      label: 'Verification Rate',
      value: `${verification.verifiedPct}%`,
      sub: `${verification.verified} of ${verification.totalActive} active`,
      icon: CheckCircle2,
      tone: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
    },
    {
      label: 'Cancellation Rate',
      value: `${registration.cancelledPct}%`,
      sub: `${registration.cancelled} of ${registration.total} total`,
      icon: Ban,
      tone: 'bg-rose-500/10 text-rose-400 border-rose-500/25',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-4"
    >
      {/* Header + Date Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] sm:text-[26px] font-extrabold tracking-tight text-white font-display leading-tight">
            Analytics
          </h1>
          <p className="text-[13px] text-slate-400 mt-0.5">
            Registration velocity, verification progress, and retention by date.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onApplyRange();
          }}
          className="flex flex-wrap items-center gap-1.5 bg-[#0F172A] border border-slate-800 rounded-xl p-1"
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
            className="h-8 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-[12px] font-semibold text-slate-200 transition-colors cursor-pointer"
          >
            {loading ? '...' : 'Apply'}
          </button>
        </form>
      </div>

      {/* 4 Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {summaryCards.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl bg-[#0F172A]/95 border border-slate-800 p-4 flex items-start justify-between gap-3"
            >
              <div>
                <div className="text-[10.5px] font-bold tracking-[0.1em] uppercase text-slate-400">
                  {item.label}
                </div>
                <div className="text-2xl font-extrabold text-white font-display mt-1.5 tabular-nums">
                  {item.value}
                </div>
                <div className="text-[11.5px] text-slate-500 mt-0.5">{item.sub}</div>
              </div>
              <div
                className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${item.tone}`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Full-Width Daily Trends */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.06, duration: 0.28 }}
        className="rounded-2xl bg-[#0F172A]/95 border border-slate-800 p-5"
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <h2 className="text-[14.5px] font-bold text-white">
              Daily registration trends
            </h2>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              Registrations grouped by India Standard Time calendar day
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-300">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF]" />
            <span>Submissions</span>
          </div>
        </div>
        <DailyTrendsChart data={trends} heightPx={205} />
      </motion.div>

      {/* Balanced 2-Column Donut Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.28 }}
          className="rounded-2xl bg-[#0F172A]/95 border border-slate-800 p-5 flex flex-col justify-between"
        >
          <div>
            <h2 className="text-[14.5px] font-bold text-white">
              Verification status
            </h2>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              Current active registration verification breakdown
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

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.28 }}
          className="rounded-2xl bg-[#0F172A]/95 border border-slate-800 p-5 flex flex-col justify-between"
        >
          <div>
            <h2 className="text-[14.5px] font-bold text-white">
              Registration retention
            </h2>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              Active vs cancelled teams across selected dates
            </p>
          </div>

          <StatusDonutChart
            total={registration.total}
            centerSubtitle="registrations"
            segments={[
              {
                label: 'Active',
                value: registration.active,
                pct: registration.activePct,
                color: '#00F0FF',
              },
              {
                label: 'Cancelled',
                value: registration.cancelled,
                pct: registration.cancelledPct,
                color: '#F43F5E',
              },
            ]}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
