import React from 'react';
import { motion } from 'framer-motion';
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Header + Date Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1
            className="text-[28px] sm:text-[32px] font-extrabold tracking-tight text-slate-900 font-display"
            style={{ color: '#0F172A' }}
          >
            Analytics
          </h1>
          <p className="text-[13.5px] text-slate-500 mt-0.5">
            Explore registration volume and current status by date.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onApplyRange();
          }}
          className="flex flex-wrap items-end gap-2.5"
        >
          <div>
            <label className="block text-[10px] font-bold tracking-wider uppercase text-slate-400 mb-1">
              FROM
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => onFromDateChange(e.target.value)}
              className="h-9 px-3 rounded-xl bg-white border border-slate-200/90 text-[12.5px] font-medium text-slate-700 shadow-xs focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold tracking-wider uppercase text-slate-400 mb-1">
              TO
            </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => onToDateChange(e.target.value)}
              className="h-9 px-3 rounded-xl bg-white border border-slate-200/90 text-[12.5px] font-medium text-slate-700 shadow-xs focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="h-9 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-[12.5px] font-semibold text-slate-700 shadow-xs transition-all cursor-pointer"
          >
            {loading ? 'Loading...' : 'Apply range'}
          </button>
        </form>
      </div>

      {/* Top Row: Trends + Verification Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.35 }}
          className="lg:col-span-7 rounded-[22px] bg-white/95 border border-slate-200/75 p-6 shadow-[0_10px_32px_-14px_rgba(15,23,42,0.08)]"
        >
          <div className="mb-4">
            <h2
              className="text-[15px] font-bold text-slate-900"
              style={{ color: '#0F172A' }}
            >
              Daily registration trends
            </h2>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              Actual MongoDB registrations grouped by IST calendar day
            </p>
          </div>
          <DailyTrendsChart data={data?.dailyTrends || []} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.35 }}
          className="lg:col-span-5 rounded-[22px] bg-white/95 border border-slate-200/75 p-6 shadow-[0_10px_32px_-14px_rgba(15,23,42,0.08)] flex flex-col justify-between"
        >
          <div>
            <h2
              className="text-[15px] font-bold text-slate-900"
              style={{ color: '#0F172A' }}
            >
              Verification status
            </h2>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              Current active registration verification
            </p>
          </div>

          <StatusDonutChart
            total={verification.totalActive}
            centerSubtitle="registrations"
            segments={[
              {
                label: 'Verified',
                value: verification.verified,
                pct: verification.verifiedPct,
                color: '#5EC89A',
              },
              {
                label: 'Pending',
                value: verification.pending,
                pct: verification.pendingPct,
                color: '#9E8CE2',
              },
            ]}
          />
        </motion.div>
      </div>

      {/* Bottom Row: Active vs Cancelled Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.35 }}
          className="lg:col-span-5 rounded-[22px] bg-white/95 border border-slate-200/75 p-6 shadow-[0_10px_32px_-14px_rgba(15,23,42,0.08)] flex flex-col justify-between"
        >
          <div>
            <h2
              className="text-[15px] font-bold text-slate-900"
              style={{ color: '#0F172A' }}
            >
              Registration status
            </h2>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              Active vs cancelled within selected dates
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
                color: '#7C6CE0',
              },
              {
                label: 'Cancelled',
                value: registration.cancelled,
                pct: registration.cancelledPct,
                color: '#E69FB3',
              },
            ]}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
