import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  CheckCircle2,
  Clock,
  CalendarDays,
  Ban,
  Activity,
} from 'lucide-react';
import { DailyTrendsChart, StatusDonutChart } from './AdminCharts';

export default function DashboardView({
  data,
  loading,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  onApplyRange,
  onNavigateTab,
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

  const kpiCards = [
    {
      label: 'TOTAL REGISTRATIONS',
      value: stats.total,
      icon: Users,
      iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-100',
      orbColor: 'bg-indigo-50/70',
      onClick: () => onNavigateTab('registrations'),
    },
    {
      label: 'VERIFIED',
      value: stats.verified,
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      orbColor: 'bg-emerald-50/70',
      onClick: () => onNavigateTab('registrations'),
    },
    {
      label: 'PENDING VERIFICATION',
      value: stats.pending,
      icon: Clock,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-100',
      orbColor: 'bg-amber-50/70',
      onClick: () => onNavigateTab('registrations'),
    },
    {
      label: "TODAY'S REGISTRATIONS",
      value: stats.today,
      icon: CalendarDays,
      iconBg: 'bg-purple-50 text-purple-600 border-purple-100',
      orbColor: 'bg-purple-50/70',
      onClick: () => onNavigateTab('registrations'),
    },
    {
      label: 'CANCELLED REGISTRATIONS',
      value: stats.cancelled,
      icon: Ban,
      iconBg: 'bg-rose-50 text-rose-500 border-rose-100',
      orbColor: 'bg-rose-50/70',
      onClick: () => onNavigateTab('cancelled'),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Header + Date Range Picker */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-slate-400">
            HIVE 2K27 · REGISTRATION OPERATIONS
          </div>
          <h1
            className="text-[28px] sm:text-[32px] font-extrabold tracking-tight text-slate-900 mt-1 font-display"
            style={{ color: '#0F172A' }}
          >
            Dashboard overview
          </h1>
          <p className="text-[13.5px] text-slate-500 mt-0.5">
            A live view of participant registrations and verification.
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
            className="h-9 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-[12.5px] font-semibold text-slate-700 shadow-xs transition-all cursor-pointer active:scale-[0.98]"
          >
            {loading ? 'Loading...' : 'Apply range'}
          </button>
        </form>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpiCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.label}
              type="button"
              onClick={card.onClick}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.35 }}
              whileHover={{ y: -3, transition: { duration: 0.18 } }}
              className="group relative overflow-hidden text-left rounded-[20px] bg-white/95 border border-slate-200/75 p-5 shadow-[0_8px_28px_-12px_rgba(15,23,42,0.08)] hover:shadow-[0_14px_34px_-12px_rgba(79,70,229,0.16)] transition-shadow cursor-pointer"
            >
              {/* Decorative Bottom-Right Quarter Circle */}
              <div
                className={`pointer-events-none absolute -bottom-7 -right-7 w-24 h-24 rounded-full ${card.orbColor} transition-transform duration-300 group-hover:scale-110`}
              />

              <div className="relative z-10 flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold tracking-[0.09em] uppercase text-slate-400 leading-snug">
                  {card.label}
                </span>
                <span
                  className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${card.iconBg}`}
                >
                  <Icon className="w-4 h-4" strokeWidth={2} />
                </span>
              </div>

              <div className="relative z-10 mt-3 text-[28px] font-extrabold text-slate-900 leading-none font-display tabular-nums">
                {card.value}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Daily Registration Trends */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.35 }}
          className="lg:col-span-8 rounded-[22px] bg-white/95 border border-slate-200/75 p-6 shadow-[0_10px_32px_-14px_rgba(15,23,42,0.08)]"
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <h2
                  className="text-[15px] font-bold text-slate-900"
                  style={{ color: '#0F172A' }}
                >
                  Daily registration trends
                </h2>
                <p className="text-[11.5px] text-slate-400">
                  Submissions by day · India Standard Time
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-slate-500">
              <span className="w-2 h-2 rounded-full bg-[#6D5BD0]" />
              <span>Registrations</span>
            </div>
          </div>

          <DailyTrendsChart data={data?.dailyTrends || []} />
        </motion.div>

        {/* Verification Status Donut */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.35 }}
          className="lg:col-span-4 rounded-[22px] bg-white/95 border border-slate-200/75 p-6 shadow-[0_10px_32px_-14px_rgba(15,23,42,0.08)] flex flex-col justify-between"
        >
          <div>
            <h2
              className="text-[15px] font-bold text-slate-900"
              style={{ color: '#0F172A' }}
            >
              Verification status
            </h2>
            <p className="text-[11.5px] text-slate-400 mt-0.5">
              Verified vs pending registrations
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
    </motion.div>
  );
}
