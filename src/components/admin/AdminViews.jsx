import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Ban,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Eye,
  Users
} from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: index => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: index * 0.065 }
  })
};

function formatIstDateTime(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

function CountUp({ value }) {
  const reducedMotion = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;

    let frame = 0;
    let startedAt;
    const duration = 650;
    const animate = timestamp => {
      if (!startedAt) startedAt = timestamp;
      const progress = Math.min(1, (timestamp - startedAt) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setShown(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, value]);

  return <>{Number(reducedMotion ? value : shown || 0).toLocaleString("en-IN")}</>;
}

function Card({ children, className = "" }) {
  return (
    <div className={`admin-surface ${className}`}>
      {children}
    </div>
  );
}

function StatusBadge({ value, kind = "verification" }) {
  const normalized = String(value || (kind === "verification" ? "pending" : "submitted")).toLowerCase();
  const style = normalized === "verified" || normalized === "submitted"
    ? "is-success"
    : normalized === "cancelled"
      ? "is-danger"
      : "is-pending";

  return <span className={`admin-badge ${style}`}>{normalized}</span>;
}

export function DateRangeFilter({ from, to, onFromChange, onToChange, onApply, loading }) {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <label className="admin-date-field">
        <span>From</span>
        <input type="date" value={from} onChange={event => onFromChange(event.target.value)} />
      </label>
      <label className="admin-date-field">
        <span>To</span>
        <input type="date" value={to} onChange={event => onToChange(event.target.value)} />
      </label>
      <button
        type="button"
        className="admin-button admin-button-soft"
        onClick={onApply}
        disabled={loading}
      >
        {loading ? "Updating..." : "Apply range"}
      </button>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, tone, loading, index }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial={reducedMotion ? false : "hidden"}
      animate="visible"
      whileHover={reducedMotion ? undefined : { y: -4, transition: { duration: 0.18 } }}
      className={`admin-surface admin-stat-card ${tone}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="admin-eyebrow">{title}</p>
          <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-800">
            {loading ? <span className="admin-skeleton inline-block h-9 w-20" /> : <CountUp value={value} />}
          </p>
        </div>
        <span className="admin-stat-icon"><Icon size={20} /></span>
      </div>
      <div className="admin-stat-accent" />
    </motion.div>
  );
}

function ChartSkeleton() {
  return <div className="admin-skeleton h-56 w-full rounded-2xl" />;
}

function TrendChart({ daily, loading }) {
  const width = 760;
  const height = 250;
  const padding = { top: 16, right: 18, bottom: 38, left: 36 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const values = daily.map(item => Number(item.registrations) || 0);
  const max = Math.max(4, Math.ceil(Math.max(0, ...values) / 4) * 4);
  const points = daily.map((item, index) => {
    const x = padding.left + (daily.length > 1 ? index / (daily.length - 1) * plotWidth : plotWidth / 2);
    const y = padding.top + (1 - (Number(item.registrations) || 0) / max) * plotHeight;
    return { ...item, x, y };
  });
  const line = points.map(point => `${point.x},${point.y}`).join(" ");
  const area = points.length
    ? `${points[0].x},${padding.top + plotHeight} ${line} ${points[points.length - 1].x},${padding.top + plotHeight}`
    : "";
  const reducedMotion = useReducedMotion();

  if (loading) return <ChartSkeleton />;
  if (!daily.length) return <div className="admin-empty-chart">No registrations in this date range.</div>;

  return (
    <div className="w-full overflow-x-auto">
      <svg className="admin-trend-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Daily registration trend">
        <defs>
          <linearGradient id="registration-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#7764d8" stopOpacity=".23" />
            <stop offset="100%" stopColor="#7764d8" stopOpacity=".015" />
          </linearGradient>
        </defs>
        {Array.from({ length: 5 }, (_, index) => {
          const y = padding.top + index * plotHeight / 4;
          return (
            <g key={index}>
              <line x1={padding.left} y1={y} x2={width - padding.right} y2={y} className="admin-chart-grid" />
              <text x={padding.left - 10} y={y + 4} textAnchor="end" className="admin-chart-label">
                {Math.round(max - index * max / 4)}
              </text>
            </g>
          );
        })}
        <polygon points={area} fill="url(#registration-area)" />
        {points.length > 1 && (
          <motion.polyline
            points={line}
            fill="none"
            className="admin-chart-line"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.85, ease: "easeOut" }}
          />
        )}
        {points.map((point, index) => {
          const showLabel = index === 0 || index === points.length - 1 || index % Math.max(1, Math.ceil(points.length / 6)) === 0;
          return (
            <g key={point.date}>
              <circle cx={point.x} cy={point.y} r="4" className="admin-chart-dot">
                <title>{point.date}: {point.registrations} registrations</title>
              </circle>
              {showLabel && (
                <text x={point.x} y={height - 12} textAnchor="middle" className="admin-chart-label">
                  {new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })
                    .format(new Date(`${point.date}T12:00:00+05:30`))}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function DonutChart({ title, description, items, loading }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const total = items.reduce((sum, item) => sum + Number(item.value || 0), 0);
  const segments = items.map((item, index) => ({
    item,
    length: total ? circumference * (Number(item.value || 0) / total) : 0,
    offset: items.slice(0, index).reduce(
      (sum, previous) => sum + (total ? circumference * (Number(previous.value || 0) / total) : 0),
      0
    )
  }));
  const reducedMotion = useReducedMotion();

  return (
    <Card className="admin-chart-card">
      <div className="mb-4">
        <h3 className="admin-section-title">{title}</h3>
        <p className="admin-section-subtitle">{description}</p>
      </div>
      {loading ? (
        <ChartSkeleton />
      ) : (
        <>
          <div className="flex items-center justify-center">
            <svg viewBox="0 0 144 144" className="h-40 w-40" role="img" aria-label={`${title}: ${items.map(item => `${item.label} ${item.value}`).join(", ")}`}>
              <circle cx="72" cy="72" r={radius} className="admin-donut-track" />
              {segments.map(({ item, length, offset }) => {
                return length > 0 ? (
                  <motion.circle
                    key={item.label}
                    cx="72"
                    cy="72"
                    r={radius}
                    className={item.color}
                    strokeDasharray={`${length} ${circumference - length}`}
                    strokeDashoffset={-offset}
                    initial={reducedMotion ? false : { strokeDasharray: `0 ${circumference}` }}
                    animate={{ strokeDasharray: `${length} ${circumference}` }}
                    transition={{ duration: reducedMotion ? 0 : 0.8, ease: "easeOut" }}
                  />
                ) : null;
              })}
              <text x="72" y="69" textAnchor="middle" className="admin-donut-total">
                {total.toLocaleString("en-IN")}
              </text>
              <text x="72" y="88" textAnchor="middle" className="admin-donut-caption">registrations</text>
            </svg>
          </div>
          <div className="mt-3 space-y-3">
            {items.map(item => (
              <div key={item.label} className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2 text-slate-500">
                  <i className={`admin-legend-dot ${item.dot}`} />
                  {item.label}
                </span>
                <span className="font-semibold text-slate-700">
                  {Number(item.value || 0).toLocaleString("en-IN")}
                  <span className="ml-1 font-normal text-slate-400">
                    {total ? `(${(Number(item.value || 0) / total * 100).toFixed(0)}%)` : "(0%)"}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}

function RecentRegistrations({ items, loading, error, onRetry, onViewAll, onViewDetails }) {
  return (
    <Card className="admin-recent-card">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="admin-section-title">Recent registrations</h3>
          <p className="admin-section-subtitle">Latest saved participant teams</p>
        </div>
        <button type="button" className="admin-text-button" onClick={onViewAll}>
          View all <ArrowRight size={15} />
        </button>
      </div>
      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map(item => <div key={item} className="admin-skeleton h-12 w-full rounded-xl" />)}
        </div>
      ) : error ? (
        <div className="admin-empty-state compact">
          <p className="admin-inline-error">{error}</p>
          <button type="button" className="admin-button admin-button-soft" onClick={onRetry}>Retry</button>
        </div>
      ) : items.length ? (
        <div className="overflow-x-auto">
          <table className="admin-table min-w-[660px]">
            <thead>
              <tr><th>Ticket / Team</th><th>Team Leader</th><th>Date (IST)</th><th>Status</th><th /></tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item._id}>
                  <td>
                    <span className="block font-semibold text-slate-800">{item.teamName}</span>
                    <span className="text-xs text-slate-400">{item.ticketId}</span>
                  </td>
                  <td>{item.teamLeadName}</td>
                  <td>{formatIstDateTime(item.createdAt)}</td>
                  <td><StatusBadge value={item.verificationStatus} /></td>
                  <td>
                    <button className="admin-icon-button" type="button" aria-label="View registration" onClick={() => onViewDetails(item._id)}>
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="admin-empty-state compact">
          <Users size={24} />
          <p>No registrations yet</p>
        </div>
      )}
    </Card>
  );
}

export function DashboardView({
  stats,
  statsLoading,
  statsError,
  analytics,
  analyticsLoading,
  analyticsError,
  analyticsRange,
  setAnalyticsRange,
  onApplyRange,
  recent,
  recentLoading,
  recentError,
  onRetryRecent,
  onViewAll,
  onViewDetails
}) {
  const cardData = [
    { title: "Total registrations", value: stats.total, icon: Users, tone: "tone-blue" },
    { title: "Verified", value: stats.verified, icon: BadgeCheck, tone: "tone-teal" },
    { title: "Pending verification", value: stats.pending, icon: Clock3, tone: "tone-amber" },
    { title: "Today's registrations", value: stats.today, icon: CalendarDays, tone: "tone-purple" },
    { title: "Cancelled registrations", value: stats.cancelled, icon: Ban, tone: "tone-rose" }
  ];

  return (
    <div className="space-y-6">
      <motion.section initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07 } } }}>
        <motion.div variants={cardVariants} custom={0} className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="admin-eyebrow">HIVE 2K27 · REGISTRATION OPERATIONS</p>
            <h1 className="admin-page-title mt-2">Dashboard overview</h1>
            <p className="mt-2 text-sm text-slate-500">A live view of participant registrations and verification.</p>
          </div>
          <DateRangeFilter
            from={analyticsRange.from}
            to={analyticsRange.to}
            onFromChange={value => setAnalyticsRange(current => ({ ...current, from: value }))}
            onToChange={value => setAnalyticsRange(current => ({ ...current, to: value }))}
            onApply={onApplyRange}
            loading={analyticsLoading}
          />
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {cardData.map((card, index) => (
            <StatCard key={card.title} {...card} index={index} loading={statsLoading} />
          ))}
        </div>
        {statsError && <p className="admin-inline-error mt-3">{statsError}</p>}
      </motion.section>

      <section className="grid gap-5 xl:grid-cols-3">
        <Card className="admin-chart-card xl:col-span-2">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="admin-heading-icon"><Activity size={18} /></span>
              <div>
                <h2 className="admin-section-title">Daily registration trends</h2>
                <p className="admin-section-subtitle">Submissions by day · India Standard Time</p>
              </div>
            </div>
            <span className="admin-chart-key"><i /> Registrations</span>
          </div>
          <TrendChart daily={analytics.daily || []} loading={analyticsLoading} />
          {analyticsError && <p className="admin-inline-error mt-3">{analyticsError}</p>}
        </Card>
        <DonutChart
          title="Verification status"
          description="Verified vs pending registrations"
          loading={analyticsLoading}
          items={[
            { label: "Verified", value: analytics.status?.verified || 0, color: "admin-donut-teal", dot: "dot-teal" },
            { label: "Pending", value: analytics.status?.pending || 0, color: "admin-donut-violet", dot: "dot-violet" }
          ]}
        />
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        <DonutChart
          title="Registration status"
          description="Active vs cancelled registrations"
          loading={analyticsLoading}
          items={[
            { label: "Active", value: analytics.registrationStatus?.active || 0, color: "admin-donut-blue", dot: "dot-blue" },
            { label: "Cancelled", value: analytics.registrationStatus?.cancelled || 0, color: "admin-donut-rose", dot: "dot-rose" }
          ]}
        />
        <div className="xl:col-span-2">
          <RecentRegistrations
            items={recent}
            loading={recentLoading}
            error={recentError}
            onRetry={onRetryRecent}
            onViewAll={onViewAll}
            onViewDetails={onViewDetails}
          />
        </div>
      </section>
    </div>
  );
}

export function AnalyticsView(props) {
  const { analytics, analyticsLoading, analyticsError, analyticsRange, setAnalyticsRange, onApplyRange } = props;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="admin-eyebrow">MEASURE & MONITOR</p>
          <h1 className="admin-page-title mt-2">Analytics</h1>
          <p className="mt-2 text-sm text-slate-500">Explore registration volume and current status by date.</p>
        </div>
        <DateRangeFilter
          from={analyticsRange.from}
          to={analyticsRange.to}
          onFromChange={value => setAnalyticsRange(current => ({ ...current, from: value }))}
          onToChange={value => setAnalyticsRange(current => ({ ...current, to: value }))}
          onApply={onApplyRange}
          loading={analyticsLoading}
        />
      </div>
      {analyticsError && <p className="admin-inline-error">{analyticsError}</p>}
      <section className="grid gap-5 xl:grid-cols-3">
        <Card className="admin-chart-card xl:col-span-2">
          <h2 className="admin-section-title mb-1">Daily registration trends</h2>
          <p className="admin-section-subtitle mb-5">Actual MongoDB registrations grouped by IST calendar day.</p>
          <TrendChart daily={analytics.daily || []} loading={analyticsLoading} />
        </Card>
        <DonutChart
          title="Verification status"
          description="Current active registration verification"
          loading={analyticsLoading}
          items={[
            { label: "Verified", value: analytics.status?.verified || 0, color: "admin-donut-teal", dot: "dot-teal" },
            { label: "Pending", value: analytics.status?.pending || 0, color: "admin-donut-violet", dot: "dot-violet" }
          ]}
        />
      </section>
      <div className="max-w-xl">
        <DonutChart
          title="Registration status"
          description="Active vs cancelled within selected dates"
          loading={analyticsLoading}
          items={[
            { label: "Active", value: analytics.registrationStatus?.active || 0, color: "admin-donut-blue", dot: "dot-blue" },
            { label: "Cancelled", value: analytics.registrationStatus?.cancelled || 0, color: "admin-donut-rose", dot: "dot-rose" }
          ]}
        />
      </div>
    </div>
  );
}

function TableLoading({ columns }) {
  return Array.from({ length: 5 }, (_, row) => (
    <tr key={row}>
      <td colSpan={columns}>
        <div className="admin-skeleton h-10 w-full rounded-lg" />
      </td>
    </tr>
  ));
}

function Pagination({ page, pagination, loading, onPageChange }) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
      <span>{pagination.total.toLocaleString("en-IN")} records · Page {page} of {pagination.totalPages || 1}</span>
      <div className="flex items-center gap-2">
        <button className="admin-icon-button" disabled={page <= 1 || loading} onClick={() => onPageChange(page - 1)} aria-label="Previous page">
          <ChevronLeft size={17} />
        </button>
        <button className="admin-icon-button" disabled={page >= (pagination.totalPages || 1) || loading} onClick={() => onPageChange(page + 1)} aria-label="Next page">
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}

export function RegistrationsView({
  registrations,
  loading,
  error,
  search,
  setSearch,
  verificationStatus,
  setVerificationStatus,
  registrationStatus,
  setRegistrationStatus,
  range,
  setRange,
  page,
  pagination,
  onPageChange,
  onSearch,
  onAdd,
  onExport,
  onCancelSelected,
  selectedIds,
  onToggleSelection,
  onToggleAll,
  onViewDetails,
  onCancel
}) {
  const allSelected = registrations.length > 0 && registrations.every(item => selectedIds.includes(item._id));
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="admin-eyebrow">PARTICIPANT RECORDS</p>
          <h1 className="admin-page-title mt-2">Registration Management</h1>
          <p className="mt-2 text-sm text-slate-500">Search, review and manage HIVE 2K27 teams.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="admin-button admin-button-primary" onClick={onAdd}>+ Add Registration</button>
          <button type="button" className="admin-button admin-button-soft" onClick={onExport}>Export to Excel</button>
          {selectedIds.length > 0 && (
            <button type="button" className="admin-button admin-button-danger" onClick={onCancelSelected}>
              Cancel Selected ({selectedIds.length})
            </button>
          )}
        </div>
      </div>

      <Card className="admin-filter-card">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(240px,1.3fr)_180px_180px_160px_160px_auto]">
          <label className="admin-search-field">
            <span className="sr-only">Search registrations</span>
            <input value={search} onChange={event => setSearch(event.target.value)} onKeyDown={event => event.key === "Enter" && onSearch()} placeholder="Search ticket, team or email..." />
          </label>
          <select className="admin-control" value={verificationStatus} onChange={event => setVerificationStatus(event.target.value)} aria-label="Filter by verification status">
            <option value="">All verification</option><option value="pending">Pending</option><option value="verified">Verified</option>
          </select>
          <select className="admin-control" value={registrationStatus} onChange={event => setRegistrationStatus(event.target.value)} aria-label="Filter by registration status">
            <option value="submitted">Active</option><option value="cancelled">Cancelled</option><option value="all">All statuses</option>
          </select>
          <input className="admin-control" type="date" value={range.from} onChange={event => setRange(current => ({ ...current, from: event.target.value }))} aria-label="From registration date" />
          <input className="admin-control" type="date" value={range.to} onChange={event => setRange(current => ({ ...current, to: event.target.value }))} aria-label="To registration date" />
          <button className="admin-button admin-button-soft" type="button" onClick={onSearch}>Apply</button>
        </div>
        {error && <p className="admin-inline-error mt-3">{error}</p>}
      </Card>

      <Card className="admin-table-card">
        <div className="overflow-x-auto">
          <table className="admin-table min-w-[1280px]">
            <thead>
              <tr>
                <th><input type="checkbox" checked={allSelected} onChange={onToggleAll} aria-label="Select all registrations on this page" /></th>
                <th>Ticket ID</th><th>Registration Date &amp; Time</th><th>Team Name</th><th>Team Leader</th>
                <th>Email / Phone</th><th>Size</th><th>College</th><th>Verification</th><th>Registration</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? <TableLoading columns={11} /> : registrations.length === 0 ? (
                <tr><td colSpan="11"><div className="admin-empty-state"><Users size={28} /><p>No registrations match these filters.</p></div></td></tr>
              ) : registrations.map(item => (
                <tr key={item._id}>
                  <td><input type="checkbox" disabled={item.registrationStatus === "cancelled"} checked={selectedIds.includes(item._id)} onChange={() => onToggleSelection(item._id)} aria-label={`Select ${item.teamName}`} /></td>
                  <td className="font-semibold text-indigo-700">{item.ticketId || "—"}</td>
                  <td className="whitespace-nowrap">{formatIstDateTime(item.createdAt)}</td>
                  <td className="font-semibold text-slate-800">{item.teamName || "—"}</td>
                  <td>{item.teamLeadName || "—"}</td>
                  <td><span className="block">{item.teamLeadEmail || item.email || "—"}</span><span className="text-xs text-slate-400">{item.teamLeadPhone || "—"}</span></td>
                  <td>{item.teamSize || "—"}</td>
                  <td>{item.collegeName || "—"}</td>
                  <td><StatusBadge value={item.verificationStatus} /></td>
                  <td><StatusBadge value={item.registrationStatus} kind="registration" /></td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button type="button" className="admin-icon-button" onClick={() => onViewDetails(item._id)} aria-label={`View ${item.teamName} details`}><Eye size={16} /></button>
                      {item.registrationStatus !== "cancelled" && (
                        <button type="button" className="admin-icon-button danger" onClick={() => onCancel(item)} aria-label={`Cancel ${item.teamName}`}><Ban size={16} /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pagination={pagination} loading={loading} onPageChange={onPageChange} />
      </Card>
    </div>
  );
}

export function CancelledView({ registrations, loading, error, search, setSearch, page, pagination, onPageChange, onSearch, onViewDetails, onRestore }) {
  return (
    <div className="space-y-5">
      <div>
        <p className="admin-eyebrow">PRESERVED RECORDS</p>
        <h1 className="admin-page-title mt-2">Cancelled Registrations</h1>
        <p className="mt-2 text-sm text-slate-500">Cancelled records remain in MongoDB and can be restored by an administrator.</p>
      </div>
      <Card className="admin-filter-card">
        <div className="flex flex-wrap gap-3">
          <input className="admin-control min-w-[240px] flex-1" value={search} onChange={event => setSearch(event.target.value)} onKeyDown={event => event.key === "Enter" && onSearch()} placeholder="Search ticket, team or email..." />
          <button className="admin-button admin-button-soft" type="button" onClick={onSearch}>Search</button>
        </div>
        {error && <p className="admin-inline-error mt-3">{error}</p>}
      </Card>
      <Card className="admin-table-card">
        <div className="overflow-x-auto">
          <table className="admin-table min-w-[1180px]">
            <thead><tr><th>Ticket ID</th><th>Team</th><th>Leader</th><th>Email</th><th>Phone</th><th>Registered (IST)</th><th>Cancelled (IST)</th><th>Reason</th><th>Actions</th></tr></thead>
            <tbody>
              {loading ? <TableLoading columns={9} /> : registrations.length === 0 ? (
                <tr><td colSpan="9"><div className="admin-empty-state"><Ban size={28} /><p>No cancelled registrations.</p></div></td></tr>
              ) : registrations.map(item => {
                const cancellation = [...(item.cancellationHistory || [])].reverse().find(event => event.action === "cancelled");
                return (
                  <tr key={item._id}>
                    <td className="font-semibold text-indigo-700">{item.ticketId || "—"}</td>
                    <td className="font-semibold text-slate-800">{item.teamName || "—"}</td>
                    <td>{item.teamLeadName || "—"}</td>
                    <td>{item.teamLeadEmail || item.email || "—"}</td>
                    <td>{item.teamLeadPhone || "—"}</td>
                    <td className="whitespace-nowrap">{formatIstDateTime(item.createdAt)}</td>
                    <td className="whitespace-nowrap">{formatIstDateTime(cancellation?.actedAt)}</td>
                    <td className="max-w-[260px] whitespace-normal">{cancellation?.reason || "—"}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button type="button" className="admin-icon-button" onClick={() => onViewDetails(item._id)} aria-label="View cancelled registration"><Eye size={16} /></button>
                        <button type="button" className="admin-button admin-button-soft small" onClick={() => onRestore(item)}>Restore</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pagination={pagination} loading={loading} onPageChange={onPageChange} />
      </Card>
    </div>
  );
}

export function SettingsView({ adminUser, onLogout, loggingOut }) {
  return (
    <div className="space-y-5">
      <div>
        <p className="admin-eyebrow">ACCOUNT & PREFERENCES</p>
        <h1 className="admin-page-title mt-2">Settings</h1>
        <p className="mt-2 text-sm text-slate-500">Administrator session and workspace information.</p>
      </div>
      <Card className="max-w-2xl p-6">
        <h2 className="admin-section-title">Administrator account</h2>
        <p className="admin-section-subtitle mt-1">Signed in with the protected HIVE admin session.</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div><dt className="admin-eyebrow">Email</dt><dd className="mt-1 break-all font-semibold text-slate-700">{adminUser?.email || "Administrator"}</dd></div>
          <div><dt className="admin-eyebrow">Role</dt><dd className="mt-1 font-semibold text-slate-700">{adminUser?.role || "admin"}</dd></div>
          <div><dt className="admin-eyebrow">Session</dt><dd className="mt-1 text-emerald-700">Authenticated · HttpOnly cookie</dd></div>
          <div><dt className="admin-eyebrow">Data source</dt><dd className="mt-1 font-semibold text-slate-700">MongoDB</dd></div>
        </dl>
        <button type="button" className="admin-button admin-button-danger mt-7" onClick={onLogout} disabled={loggingOut}>
          {loggingOut ? "Signing out..." : "Sign out"}
        </button>
      </Card>
    </div>
  );
}
