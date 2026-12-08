import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Archive,
  BarChart3,
  Bell,
  ChevronDown,
  CircleUserRound,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Users,
  X
} from "lucide-react";
import {
  AnalyticsView,
  CancelledView,
  DashboardView,
  RegistrationsView,
  SettingsView
} from "../components/admin/AdminViews.jsx";
import {
  CancellationDialog,
  ExportDialog,
  ManualRegistrationDialog,
  RegistrationDetailsDialog,
  RestoreDialog
} from "../components/admin/AdminDialogs.jsx";
import "./AdminPanel.css";

const pageItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "registrations", label: "Registrations", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "cancelled", label: "Cancelled", icon: Archive }
];

const initialStats = { total: 0, verified: 0, pending: 0, today: 0, cancelled: 0 };
const initialAnalytics = {
  daily: [],
  status: { verified: 0, pending: 0 },
  registrationStatus: { active: 0, cancelled: 0 },
  range: { from: "", to: "" }
};
const DAY_IN_MS = 24 * 60 * 60 * 1000;
const IST_OFFSET_MS = 330 * 60 * 1000;

function getIstDateString(date) {
  const istDate = new Date(date.getTime() + IST_OFFSET_MS);
  return [
    istDate.getUTCFullYear(),
    String(istDate.getUTCMonth() + 1).padStart(2, "0"),
    String(istDate.getUTCDate()).padStart(2, "0")
  ].join("-");
}

function createInitialAnalyticsRange() {
  const now = new Date();
  const to = getIstDateString(now);
  const fromDate = new Date(`${to}T00:00:00.000+05:30`);
  fromDate.setTime(fromDate.getTime() - 13 * DAY_IN_MS);
  return { from: getIstDateString(fromDate), to };
}

async function requestJson(path, options = {}) {
  const response = await fetch(path, {
    credentials: "include",
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) {
    const error = new Error(data.message || "The admin request could not be completed.");
    error.status = response.status;
    throw error;
  }
  return data;
}

function getApiError(error) {
  return error?.message || "A network error occurred. Please try again.";
}

function EmptyPage({ children }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className="admin-page-transition"
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: reducedMotion ? 0 : 0.18 }}
    >
      {children}
    </motion.div>
  );
}

function Toast({ toast, onDismiss }) {
  if (!toast) return null;
  return (
    <motion.div
      role="status"
      className={`admin-toast ${toast.type === "error" ? "is-error" : "is-success"}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
    >
      <span>{toast.message}</span>
      <button type="button" aria-label="Dismiss message" onClick={onDismiss}><X size={15} /></button>
    </motion.div>
  );
}

function LoadingDialog() {
  return (
    <div className="admin-modal-backdrop">
      <div className="admin-loading-dialog" role="dialog" aria-modal="true" aria-label="Loading registration details">
        <div className="admin-loading-spinner" />
        <p>Loading registration details...</p>
      </div>
    </div>
  );
}

export default function AdminDashboard({ adminUser }) {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const [stats, setStats] = useState(initialStats);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState("");
  const [analytics, setAnalytics] = useState(initialAnalytics);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [analyticsError, setAnalyticsError] = useState("");
  const [analyticsRange, setAnalyticsRange] = useState(createInitialAnalyticsRange);

  const [recent, setRecent] = useState([]);
  const [recentLoading, setRecentLoading] = useState(true);
  const [recentError, setRecentError] = useState("");
  const [registrations, setRegistrations] = useState([]);
  const [registrationsLoading, setRegistrationsLoading] = useState(false);
  const [registrationsError, setRegistrationsError] = useState("");
  const [registrationFilters, setRegistrationFilters] = useState({
    search: "",
    verificationStatus: "",
    registrationStatus: "submitted",
    from: "",
    to: ""
  });
  const [appliedRegistrationFilters, setAppliedRegistrationFilters] = useState(registrationFilters);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, totalPages: 1 });
  const [selectedRecords, setSelectedRecords] = useState([]);

  const [cancelledRegistrations, setCancelledRegistrations] = useState([]);
  const [cancelledLoading, setCancelledLoading] = useState(false);
  const [cancelledError, setCancelledError] = useState("");
  const [cancelledSearch, setCancelledSearch] = useState("");
  const [appliedCancelledSearch, setAppliedCancelledSearch] = useState("");
  const [cancelledPage, setCancelledPage] = useState(1);
  const [cancelledPagination, setCancelledPagination] = useState({ total: 0, page: 1, limit: 10, totalPages: 1 });

  const [manualOpen, setManualOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [cancelTargets, setCancelTargets] = useState(null);
  const [cancelSubmitting, setCancelSubmitting] = useState(false);
  const [restoreTarget, setRestoreTarget] = useState(null);
  const [restoreSubmitting, setRestoreSubmitting] = useState(false);
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailActionLoading, setDetailActionLoading] = useState(false);

  const pageTitle = useMemo(() => ({
    dashboard: "Dashboard",
    registrations: "Registrations",
    analytics: "Analytics",
    cancelled: "Cancelled registrations",
    settings: "Settings"
  }[activePage] || "Dashboard"), [activePage]);

  const showError = useCallback((error, fallback) => {
    if (error?.status === 401) {
      navigate("/admin", { replace: true });
      return;
    }
    setToast({ type: "error", message: getApiError(error) || fallback });
  }, [navigate]);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError("");
    try {
      const data = await requestJson("/api/admin/dashboard/stats");
      setStats({
        total: Number(data.stats?.total || 0),
        verified: Number(data.stats?.verified || 0),
        pending: Number(data.stats?.pending || 0),
        today: Number(data.stats?.today || 0),
        cancelled: Number(data.stats?.cancelled || 0)
      });
    } catch (error) {
      if (error.status === 401) navigate("/admin", { replace: true });
      else setStatsError(getApiError(error));
    } finally {
      setStatsLoading(false);
    }
  }, [navigate]);

  const fetchAnalytics = useCallback(async () => {
    setAnalyticsLoading(true);
    setAnalyticsError("");
    try {
      const params = new URLSearchParams();
      if (analyticsRange.from) params.set("from", analyticsRange.from);
      if (analyticsRange.to) params.set("to", analyticsRange.to);
      const query = params.toString();
      const data = await requestJson(`/api/admin/dashboard/analytics${query ? `?${query}` : ""}`);
      setAnalytics({
        daily: Array.isArray(data.analytics?.daily) ? data.analytics.daily : [],
        status: {
          verified: Number(data.analytics?.status?.verified || 0),
          pending: Number(data.analytics?.status?.pending || 0)
        },
        registrationStatus: {
          active: Number(data.analytics?.registrationStatus?.active || 0),
          cancelled: Number(data.analytics?.registrationStatus?.cancelled || 0)
        },
        range: data.analytics?.range || { from: "", to: "" }
      });
    } catch (error) {
      if (error.status === 401) navigate("/admin", { replace: true });
      else setAnalyticsError(getApiError(error));
    } finally {
      setAnalyticsLoading(false);
    }
  }, [analyticsRange.from, analyticsRange.to, navigate]);

  const fetchRecent = useCallback(async () => {
    setRecentLoading(true);
    setRecentError("");
    try {
      const data = await requestJson("/api/admin/registrations?limit=5");
      setRecent(data.registrations || []);
    } catch (error) {
      if (error.status === 401) navigate("/admin", { replace: true });
      else setRecentError(getApiError(error));
    } finally {
      setRecentLoading(false);
    }
  }, [navigate]);

  const fetchRegistrations = useCallback(async () => {
    setRegistrationsLoading(true);
    setRegistrationsError("");
    const params = new URLSearchParams({ page: String(page), limit: "10" });
    Object.entries(appliedRegistrationFilters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    try {
      const data = await requestJson(`/api/admin/registrations?${params.toString()}`);
      setRegistrations(data.registrations || []);
      setPagination(data.pagination || { total: 0, page: 1, limit: 10, totalPages: 1 });
    } catch (error) {
      if (error.status === 401) navigate("/admin", { replace: true });
      else setRegistrationsError(getApiError(error));
    } finally {
      setRegistrationsLoading(false);
    }
  }, [appliedRegistrationFilters, navigate, page]);

  const fetchCancelled = useCallback(async () => {
    setCancelledLoading(true);
    setCancelledError("");
    const params = new URLSearchParams({ page: String(cancelledPage), limit: "10" });
    if (appliedCancelledSearch) params.set("search", appliedCancelledSearch);
    try {
      const data = await requestJson(`/api/admin/registrations/cancelled?${params.toString()}`);
      setCancelledRegistrations(data.registrations || []);
      setCancelledPagination(data.pagination || { total: 0, page: 1, limit: 10, totalPages: 1 });
    } catch (error) {
      if (error.status === 401) navigate("/admin", { replace: true });
      else setCancelledError(getApiError(error));
    } finally {
      setCancelledLoading(false);
    }
  }, [appliedCancelledSearch, cancelledPage, navigate]);

  const refreshOverview = useCallback(() => Promise.all([
    fetchStats(),
    fetchAnalytics(),
    fetchRecent()
  ]), [fetchAnalytics, fetchRecent, fetchStats]);

  const refreshManagementData = useCallback(async () => {
    await refreshOverview();
    if (activePage === "registrations") await fetchRegistrations();
    if (activePage === "cancelled") await fetchCancelled();
  }, [activePage, fetchCancelled, fetchRegistrations, refreshOverview]);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) refreshOverview();
    });
    return () => {
      active = false;
    };
  }, [refreshOverview]);

  useEffect(() => {
    if (activePage !== "registrations") return undefined;
    let active = true;
    Promise.resolve().then(() => {
      if (active) fetchRegistrations();
    });
    return () => {
      active = false;
    };
  }, [activePage, fetchRegistrations]);

  useEffect(() => {
    if (activePage !== "cancelled") return undefined;
    let active = true;
    Promise.resolve().then(() => {
      if (active) fetchCancelled();
    });
    return () => {
      active = false;
    };
  }, [activePage, fetchCancelled]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await requestJson("/api/admin/logout", { method: "POST" });
    } catch (error) {
      if (error.status !== 401) setToast({ type: "error", message: "Logout request failed; redirecting to sign in." });
    } finally {
      navigate("/admin", { replace: true });
    }
  };

  const handleViewDetails = async id => {
    setDetailsLoading(true);
    setSelectedRegistration(null);
    try {
      const data = await requestJson(`/api/admin/registrations/${id}`);
      setSelectedRegistration(data.registration);
    } catch (error) {
      showError(error, "Unable to load registration details.");
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleVerification = async verificationStatus => {
    if (!selectedRegistration) return;
    setDetailActionLoading(true);
    try {
      const data = await requestJson(
        `/api/admin/registrations/${selectedRegistration._id}/verification`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ verificationStatus })
        }
      );
      setSelectedRegistration(data.registration);
      await refreshManagementData();
      setToast({ type: "success", message: `Registration marked ${verificationStatus}.` });
    } catch (error) {
      showError(error, "Unable to update verification status.");
    } finally {
      setDetailActionLoading(false);
    }
  };

  const openCancelDialog = registration => {
    setSelectedRegistration(null);
    setCancelTargets(Array.isArray(registration) ? registration : [registration]);
  };

  const handleCancelConfirm = async reason => {
    if (!cancelTargets?.length || cancelSubmitting) return;
    setCancelSubmitting(true);
    try {
      let result;
      if (cancelTargets.length === 1) {
        result = await requestJson(`/api/admin/registrations/${cancelTargets[0]._id}/cancel`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason })
        });
      } else {
        result = await requestJson("/api/admin/registrations/cancel", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ids: cancelTargets.map(item => item._id), reason })
        });
      }
      const count = Number(result.cancelledCount ?? 1);
      const skipped = Number(result.skippedCount || 0);
      setCancelTargets(null);
      setSelectedRecords([]);
      setToast({
        type: "success",
        message: `${count} registration${count === 1 ? "" : "s"} cancelled${skipped ? `; ${skipped} already cancelled` : ""}. Records were preserved.`
      });
      await refreshManagementData();
    } catch (error) {
      showError(error, "Unable to cancel the selected registrations.");
    } finally {
      setCancelSubmitting(false);
    }
  };

  const handleRestore = async () => {
    if (!restoreTarget || restoreSubmitting) return;
    setRestoreSubmitting(true);
    try {
      await requestJson(`/api/admin/registrations/${restoreTarget._id}/restore`, { method: "POST" });
      setRestoreTarget(null);
      setToast({ type: "success", message: `${restoreTarget.teamName} was restored.` });
      await refreshManagementData();
    } catch (error) {
      showError(error, "Unable to restore this registration.");
    } finally {
      setRestoreSubmitting(false);
    }
  };

  const handleExport = async ({ from, to, includeCancelled }) => {
    setExporting(true);
    try {
      const params = new URLSearchParams({ includeCancelled: String(includeCancelled) });
      if (from) params.set("from", from);
      if (to) params.set("to", to);
      const response = await fetch(`/api/admin/registrations/export?${params}`, { credentials: "include" });
      if (response.status === 401) {
        navigate("/admin", { replace: true });
        return;
      }
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || "The Excel export failed.");
      }
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = "hive-2k27-registrations.xlsx";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
      setExportOpen(false);
      setToast({ type: "success", message: "Excel workbook downloaded." });
    } catch (error) {
      setToast({ type: "error", message: getApiError(error) });
    } finally {
      setExporting(false);
    }
  };

  const toggleRecord = item => {
    setSelectedRecords(current => current.some(record => record._id === item._id)
      ? current.filter(record => record._id !== item._id)
      : [...current, item]);
  };

  const toggleAllRecords = () => {
    const selectable = registrations.filter(item => item.registrationStatus !== "cancelled");
    const allSelected = selectable.length > 0 && selectable.every(item => selectedRecords.some(record => record._id === item._id));
    setSelectedRecords(current => allSelected
      ? current.filter(record => !selectable.some(item => item._id === record._id))
      : [...current.filter(record => !selectable.some(item => item._id === record._id)), ...selectable]);
  };

  const applyGlobalSearch = event => {
    event.preventDefault();
    const next = { ...registrationFilters, search: globalSearch };
    setRegistrationFilters(next);
    setAppliedRegistrationFilters(next);
    setSelectedRecords([]);
    setPage(1);
    setActivePage("registrations");
    setSearchOpen(false);
  };

  const handlePageChange = nextPage => {
    setPage(nextPage);
    setSelectedRecords([]);
  };

  const handleCancelledPageChange = nextPage => setCancelledPage(nextPage);

  const handleCreated = async result => {
    setManualOpen(false);
    setActivePage("registrations");
    setPage(1);
    setAppliedRegistrationFilters({ ...registrationFilters, registrationStatus: "submitted" });
    setRegistrationFilters(current => ({ ...current, registrationStatus: "submitted" }));
    setToast({ type: "success", message: `Registration ${result.ticketId} was saved.` });
    await refreshOverview();
  };

  const applyRegistrationFilters = () => {
    setSelectedRecords([]);
    setPage(1);
    setAppliedRegistrationFilters({ ...registrationFilters });
  };

  const applyCancelledSearch = () => {
    setCancelledPage(1);
    setAppliedCancelledSearch(cancelledSearch.trim());
  };

  const navigatePage = id => {
    setActivePage(id);
    setSidebarOpen(false);
    setNotificationsOpen(false);
    setProfileOpen(false);
  };

  const openDetailsFromNotification = item => {
    setNotificationsOpen(false);
    handleViewDetails(item._id);
  };

  const pageContent = () => {
    if (activePage === "dashboard") {
      return (
        <DashboardView
          stats={stats}
          statsLoading={statsLoading}
          statsError={statsError}
          analytics={analytics}
          analyticsLoading={analyticsLoading}
          analyticsError={analyticsError}
          analyticsRange={analyticsRange}
          setAnalyticsRange={setAnalyticsRange}
          onApplyRange={fetchAnalytics}
          recent={recent}
          recentLoading={recentLoading}
          recentError={recentError}
          onRetryRecent={fetchRecent}
          onViewAll={() => navigatePage("registrations")}
          onViewDetails={handleViewDetails}
        />
      );
    }
    if (activePage === "analytics") {
      return (
        <AnalyticsView
          analytics={analytics}
          analyticsLoading={analyticsLoading}
          analyticsError={analyticsError}
          analyticsRange={analyticsRange}
          setAnalyticsRange={setAnalyticsRange}
          onApplyRange={fetchAnalytics}
        />
      );
    }
    if (activePage === "registrations") {
      return (
        <RegistrationsView
          registrations={registrations}
          loading={registrationsLoading}
          error={registrationsError}
          search={registrationFilters.search}
          setSearch={value => setRegistrationFilters(current => ({ ...current, search: value }))}
          verificationStatus={registrationFilters.verificationStatus}
          setVerificationStatus={value => setRegistrationFilters(current => ({ ...current, verificationStatus: value }))}
          registrationStatus={registrationFilters.registrationStatus}
          setRegistrationStatus={value => setRegistrationFilters(current => ({ ...current, registrationStatus: value }))}
          range={{ from: registrationFilters.from, to: registrationFilters.to }}
          setRange={update => setRegistrationFilters(current => update(current))}
          page={page}
          pagination={pagination}
          onPageChange={handlePageChange}
          onSearch={applyRegistrationFilters}
          onAdd={() => setManualOpen(true)}
          onExport={() => setExportOpen(true)}
          onCancelSelected={() => openCancelDialog(selectedRecords)}
          selectedIds={selectedRecords.map(item => item._id)}
          onToggleSelection={id => {
            const item = registrations.find(record => record._id === id);
            if (item) toggleRecord(item);
          }}
          onToggleAll={toggleAllRecords}
          onViewDetails={handleViewDetails}
          onCancel={openCancelDialog}
        />
      );
    }
    if (activePage === "cancelled") {
      return (
        <CancelledView
          registrations={cancelledRegistrations}
          loading={cancelledLoading}
          error={cancelledError}
          search={cancelledSearch}
          setSearch={setCancelledSearch}
          page={cancelledPage}
          pagination={cancelledPagination}
          onPageChange={handleCancelledPageChange}
          onSearch={applyCancelledSearch}
          onViewDetails={handleViewDetails}
          onRestore={setRestoreTarget}
        />
      );
    }
    return <SettingsView adminUser={adminUser} onLogout={handleLogout} loggingOut={isLoggingOut} />;
  };

  const visibleNav = [...pageItems, { id: "settings", label: "Settings", icon: Settings }];
  const dialogItems = [
    manualOpen && <ManualRegistrationDialog key="manual" onClose={() => setManualOpen(false)} onCreated={handleCreated} />,
    cancelTargets && <CancellationDialog key="cancel" registrations={cancelTargets} onClose={() => setCancelTargets(null)} onConfirm={handleCancelConfirm} submitting={cancelSubmitting} />,
    exportOpen && <ExportDialog key="export" onClose={() => setExportOpen(false)} onExport={handleExport} exporting={exporting} />,
    restoreTarget && <RestoreDialog key="restore" registration={restoreTarget} onClose={() => setRestoreTarget(null)} onConfirm={handleRestore} submitting={restoreSubmitting} />,
    selectedRegistration && (
      <RegistrationDetailsDialog
        key="details"
        registration={selectedRegistration}
        onClose={() => setSelectedRegistration(null)}
        onVerify={handleVerification}
        onCancel={openCancelDialog}
        onRestore={() => { setRestoreTarget(selectedRegistration); setSelectedRegistration(null); }}
        updating={detailActionLoading}
      />
    )
  ].filter(Boolean);

  return (
    <div className="hive-admin-shell">
      {sidebarOpen && <button className="admin-mobile-scrim" type="button" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <motion.aside
        className={`admin-sidebar ${sidebarOpen ? "is-open" : ""}`}
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.3 }}
      >
        <button type="button" className="admin-brand" onClick={() => navigatePage("dashboard")} aria-label="HIVE 2K27 admin home">
          <img src="/images/hive-admin-logo.png" alt="HIVE" />
          <span className="admin-brand-tooltip">HIVE 2K27</span>
        </button>
        <nav className="admin-rail-nav" aria-label="Admin sections">
          {visibleNav.map(item => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                className={`admin-rail-link ${activePage === item.id ? "is-active" : ""}`}
                title={item.label}
                aria-label={item.label}
                aria-current={activePage === item.id ? "page" : undefined}
                onClick={() => navigatePage(item.id)}
              >
                <Icon size={20} strokeWidth={1.8} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="admin-rail-bottom">
          <span className="admin-auth-dot" title="Authenticated session"><ShieldCheck size={17} /></span>
          <button type="button" className="admin-rail-link is-logout" onClick={handleLogout} disabled={isLoggingOut} title="Logout" aria-label="Logout">
            <LogOut size={19} /><span>Logout</span>
          </button>
        </div>
      </motion.aside>

      <div className="admin-workspace">
        <motion.header
          className="admin-topbar"
          initial={reducedMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : 0.08 }}
        >
          <div className="admin-topbar-heading">
            <button type="button" className="admin-mobile-menu" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <div className="admin-topbar-mark"><img src="/images/hive-admin-logo.png" alt="" /></div>
            <div>
              <p className="admin-topbar-kicker">HIVE 2K27 · ADMIN</p>
              <h1>{pageTitle}</h1>
            </div>
          </div>

          <nav className="admin-pill-nav" aria-label="Primary navigation">
            {pageItems.map(item => (
              <button type="button" key={item.id} className={activePage === item.id ? "is-active" : ""} onClick={() => navigatePage(item.id)}>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="admin-toolbar-actions">
            <form className={`admin-global-search ${searchOpen ? "is-open" : ""}`} onSubmit={applyGlobalSearch}>
              {searchOpen && <input autoFocus value={globalSearch} onChange={event => setGlobalSearch(event.target.value)} placeholder="Find a team..." aria-label="Search registrations" />}
              <button type={searchOpen ? "submit" : "button"} className="admin-icon-button" onClick={() => !searchOpen && setSearchOpen(true)} aria-label="Search">
                <Search size={18} />
              </button>
            </form>

            <div className="admin-popover-anchor">
              <button type="button" className={`admin-icon-button ${notificationsOpen ? "is-selected" : ""}`} onClick={() => { setNotificationsOpen(value => !value); setProfileOpen(false); }} aria-label="Recent registrations" title="Recent registrations">
                <Bell size={18} /><i className="admin-notification-dot" />
              </button>
              {notificationsOpen && (
                <div className="admin-popover admin-notifications">
                  <div className="admin-popover-heading">
                    <div><strong>Recent activity</strong><span>Latest registrations</span></div>
                    <button type="button" className="admin-popover-close" onClick={() => setNotificationsOpen(false)} aria-label="Close recent activity">
                      <X size={14} />
                    </button>
                  </div>
                  {recent.length ? recent.slice(0, 4).map(item => (
                    <button type="button" key={item._id} onClick={() => openDetailsFromNotification(item)}>
                      <span className="admin-notification-avatar">{(item.teamName || "H").slice(0, 1).toUpperCase()}</span>
                      <span><strong>{item.teamName}</strong><small>{item.ticketId} · {item.teamLeadName}</small></span>
                    </button>
                  )) : <p className="admin-popover-empty">No recent registrations.</p>}
                  <button type="button" className="admin-popover-link" onClick={() => navigatePage("registrations")}>View registrations</button>
                </div>
              )}
            </div>

            <div className="admin-popover-anchor">
              <button type="button" className="admin-profile-button" onClick={() => { setProfileOpen(value => !value); setNotificationsOpen(false); }} aria-label="Administrator menu">
                <span className="admin-profile-avatar"><CircleUserRound size={20} /></span>
                <span className="admin-profile-label">{adminUser?.email?.split("@")[0] || "Admin"}</span>
                <ChevronDown size={14} />
              </button>
              {profileOpen && (
                <div className="admin-popover admin-profile-popover">
                  <div className="admin-profile-summary">
                    <div><strong>{adminUser?.email || "Administrator"}</strong><span>HIVE admin</span></div>
                    <button type="button" className="admin-popover-close" onClick={() => setProfileOpen(false)} aria-label="Close administrator menu">
                      <X size={14} />
                    </button>
                  </div>
                  <button type="button" onClick={() => navigatePage("settings")}><Settings size={16} /> Settings</button>
                  <button type="button" onClick={handleLogout}><LogOut size={16} /> {isLoggingOut ? "Signing out..." : "Logout"}</button>
                </div>
              )}
            </div>
            <button type="button" className="admin-icon-button admin-settings-shortcut" onClick={() => navigatePage("settings")} aria-label="Settings" title="Settings"><Settings size={18} /></button>
          </div>
        </motion.header>

        <main className="admin-content">
          <AnimatePresence mode="wait" initial={false}>
            <EmptyPage key={activePage}>{pageContent()}</EmptyPage>
          </AnimatePresence>
        </main>
      </div>

      {detailsLoading && !selectedRegistration && <LoadingDialog />}
      <AnimatePresence mode="wait">{dialogItems}</AnimatePresence>
      <AnimatePresence><Toast toast={toast} onDismiss={() => setToast(null)} /></AnimatePresence>
    </div>
  );
}
