import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import {
  adminApi,
  getAdminToken,
  getAdminUser,
  clearAdminSession,
  getTodayIstDateString,
  getOffsetIstDateString,
} from './adminApi';
import AdminShell from './components/AdminShell';
import DashboardView from './components/DashboardView';
import RegistrationsView from './components/RegistrationsView';
import AnalyticsView from './components/AnalyticsView';
import CancelledView from './components/CancelledView';
import SettingsView from './components/SettingsView';
import RegistrationDetailsModal from './components/RegistrationDetailsModal';
import NewRegistrationModal from './components/NewRegistrationModal';
import ExcelExportModal from './components/ExcelExportModal';
import CancelConfirmModal from './components/CancelConfirmModal';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [adminUser, setAdminUser] = useState(() => getAdminUser());
  const [dbConnected, setDbConnected] = useState(true);

  // Dashboard & Analytics shared date range (default last 14 days IST)
  const [dashFrom, setDashFrom] = useState(() => getOffsetIstDateString(-13));
  const [dashTo, setDashTo] = useState(() => getTodayIstDateString());
  const [dashData, setDashData] = useState(null);
  const [dashLoading, setDashLoading] = useState(false);

  // Registrations table state
  const [registrations, setRegistrations] = useState([]);
  const [regLoading, setRegLoading] = useState(false);
  const [filters, setFilters] = useState({
    q: '',
    verificationStatus: 'all',
    registrationStatus: 'active',
    from: '',
    to: '',
  });

  // Cancelled tab state
  const [cancelledList, setCancelledList] = useState([]);
  const [cancelledLoading, setCancelledLoading] = useState(false);
  const [cancelledSearch, setCancelledSearch] = useState('');

  // Modals & Action states
  const [detailItem, setDetailItem] = useState(null);
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [toast, setToast] = useState(null);

  const searchInputRef = useRef(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((curr) => (curr && Date.now() - curr.id >= 3400 ? null : curr));
    }, 3500);
  }, []);

  const handleLogout = useCallback(() => {
    clearAdminSession();
    navigate('/admin/login', { replace: true });
  }, [navigate]);

  // Auth verification & unauthorized listener
  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      navigate('/admin/login', { replace: true });
      return;
    }

    adminApi
      .me()
      .then((res) => {
        if (res.admin) setAdminUser(res.admin);
        if (typeof res.database?.connected === 'boolean') {
          setDbConnected(res.database.connected);
        }
      })
      .catch(() => {
        // Unauthorized event handles redirect
      });

    const onUnauthorized = () => {
      navigate('/admin/login', { replace: true });
    };
    window.addEventListener('hive-admin-unauthorized', onUnauthorized);
    return () =>
      window.removeEventListener('hive-admin-unauthorized', onUnauthorized);
  }, [navigate]);

  const loadDashboard = useCallback(
    async (from = dashFrom, to = dashTo) => {
      setDashLoading(true);
      try {
        const res = await adminApi.getDashboard({ from, to });
        setDashData(res);
        if (typeof res.databaseConnected === 'boolean') {
          setDbConnected(res.databaseConnected);
        }
      } catch (err) {
        showToast(err.message || 'Failed to load dashboard metrics', 'error');
      } finally {
        setDashLoading(false);
      }
    },
    [dashFrom, dashTo, showToast]
  );

  const loadRegistrations = useCallback(
    async (customFilters = filters) => {
      setRegLoading(true);
      try {
        const res = await adminApi.listRegistrations(customFilters);
        setRegistrations(res.data || []);
      } catch (err) {
        showToast(err.message || 'Failed to load registrations', 'error');
      } finally {
        setRegLoading(false);
      }
    },
    [filters, showToast]
  );

  const loadCancelled = useCallback(
    async (q = cancelledSearch) => {
      setCancelledLoading(true);
      try {
        const res = await adminApi.listRegistrations({
          q,
          registrationStatus: 'cancelled',
          verificationStatus: 'all',
        });
        setCancelledList(res.data || []);
      } catch (err) {
        showToast(err.message || 'Failed to load cancelled list', 'error');
      } finally {
        setCancelledLoading(false);
      }
    },
    [cancelledSearch, showToast]
  );

  // Initial data load
  useEffect(() => {
    if (!getAdminToken()) return;
    loadDashboard();
    loadRegistrations();
    loadCancelled();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [refreshing, setRefreshing] = useState(false);

  const refreshAll = useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.all([
        loadDashboard(),
        loadRegistrations(),
        loadCancelled(),
      ]);
    } finally {
      setRefreshing(false);
    }
  }, [loadDashboard, loadRegistrations, loadCancelled]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'verificationStatus' || key === 'registrationStatus') {
        loadRegistrations(next);
      }
      return next;
    });
  };

  const handleApplyPresetFilter = (preset) => {
    setFilters((prev) => {
      const next = { ...prev, ...preset };
      loadRegistrations(next);
      return next;
    });
  };

  const handleResetFilters = () => {
    const clean = {
      q: '',
      verificationStatus: 'all',
      registrationStatus: 'active',
      from: '',
      to: '',
    };
    setFilters(clean);
    loadRegistrations(clean);
  };

  const handleToggleVerification = async (rec, nextStatus) => {
    const id = rec._id || rec.ticketId;
    setActionLoadingId(id);
    try {
      const res = await adminApi.updateVerification(id, nextStatus);
      const updated = res.data;
      setRegistrations((prev) =>
        prev.map((item) =>
          (item._id || item.ticketId) === id ? updated : item
        )
      );
      if (detailItem && (detailItem._id || detailItem.ticketId) === id) {
        setDetailItem(updated);
      }
      loadDashboard();
      showToast(
        `${rec.teamName} marked as ${nextStatus === 'verified' ? 'Verified' : 'Pending'}.`
      );
    } catch (err) {
      showToast(err.message || 'Verification update failed', 'error');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleConfirmCancel = async (rec, reason) => {
    const id = rec._id || rec.ticketId;
    setActionLoadingId(id);
    try {
      const res = await adminApi.cancelRegistration(id, reason);
      const updated = res.data;
      setCancelTarget(null);
      if (detailItem && (detailItem._id || detailItem.ticketId) === id) {
        setDetailItem(updated);
      }
      refreshAll();
      showToast(`Cancelled registration for ${rec.teamName}.`);
    } catch (err) {
      showToast(err.message || 'Failed to cancel registration', 'error');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleRestore = async (rec) => {
    const id = rec._id || rec.ticketId;
    setActionLoadingId(id);
    try {
      const res = await adminApi.restoreRegistration(id);
      const updated = res.data;
      if (detailItem && (detailItem._id || detailItem.ticketId) === id) {
        setDetailItem(updated);
      }
      refreshAll();
      showToast(`Restored registration for ${rec.teamName}.`);
    } catch (err) {
      showToast(err.message || 'Failed to restore registration', 'error');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleQuickSearch = () => {
    setActiveTab('registrations');
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 120);
  };

  return (
    <AdminShell
      activeTab={activeTab}
      onSelectTab={(tab) => setActiveTab(tab)}
      adminEmail={adminUser?.email || 'hivethehackathon@gmail.com'}
      onLogout={handleLogout}
      onQuickSearch={handleQuickSearch}
      onRefresh={refreshAll}
      refreshing={refreshing}
      pendingCount={dashData?.stats?.pending || 0}
      cancelledCount={dashData?.stats?.cancelled || 0}
      dbConnected={dbConnected}
    >
      <AnimatePresence mode="wait">
        {activeTab === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <DashboardView
              data={dashData}
              loading={dashLoading}
              fromDate={dashFrom}
              toDate={dashTo}
              onFromDateChange={setDashFrom}
              onToDateChange={setDashTo}
              onApplyRange={() => loadDashboard(dashFrom, dashTo)}
              onNavigateTab={(tab) => setActiveTab(tab)}
              recentRegistrations={registrations.slice(0, 5)}
              onViewDetails={(rec) => setDetailItem(rec)}
              onOpenNewModal={() => setNewModalOpen(true)}
            />
          </motion.div>
        )}

        {activeTab === 'registrations' && (
          <motion.div
            key="registrations"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <RegistrationsView
              registrations={registrations}
              loading={regLoading}
              filters={filters}
              onFilterChange={handleFilterChange}
              onApplyPresetFilter={handleApplyPresetFilter}
              onApplyFilters={() => loadRegistrations(filters)}
              onResetFilters={handleResetFilters}
              onOpenNewModal={() => setNewModalOpen(true)}
              onOpenExportModal={() => setExportModalOpen(true)}
              onViewDetails={(rec) => setDetailItem(rec)}
              onToggleVerification={handleToggleVerification}
              onRequestCancel={(rec) => setCancelTarget(rec)}
              onRestoreRegistration={handleRestore}
              actionLoadingId={actionLoadingId}
              searchInputRef={searchInputRef}
            />
          </motion.div>
        )}

        {activeTab === 'analytics' && (
          <motion.div
            key="analytics"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <AnalyticsView
              data={dashData}
              loading={dashLoading}
              fromDate={dashFrom}
              toDate={dashTo}
              onFromDateChange={setDashFrom}
              onToDateChange={setDashTo}
              onApplyRange={() => loadDashboard(dashFrom, dashTo)}
            />
          </motion.div>
        )}

        {activeTab === 'cancelled' && (
          <motion.div
            key="cancelled"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <CancelledView
              registrations={cancelledList}
              loading={cancelledLoading}
              searchQuery={cancelledSearch}
              onSearchChange={setCancelledSearch}
              onApplySearch={() => loadCancelled(cancelledSearch)}
              onViewDetails={(rec) => setDetailItem(rec)}
              onRestoreRegistration={handleRestore}
              onOpenExportModal={() => setExportModalOpen(true)}
              actionLoadingId={actionLoadingId}
            />
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div
            key="settings"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <SettingsView
              adminEmail={adminUser?.email || 'hivethehackathon@gmail.com'}
              dbConnected={dbConnected}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <RegistrationDetailsModal
        registration={detailItem}
        onClose={() => setDetailItem(null)}
        onToggleVerification={handleToggleVerification}
        onRequestCancel={(rec) => setCancelTarget(rec)}
        onRestoreRegistration={handleRestore}
        actionLoading={Boolean(actionLoadingId)}
      />

      <NewRegistrationModal
        open={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        onCreated={(created, res) => {
          refreshAll();
          // Show which backend channels synced after manual admin registration
          const synced = [
            res?.dbSaved ? 'DB' : 'Memory',
            res?.emailSent ? 'Email' : null,
            res?.sheetSynced ? 'Sheet' : null,
            res?.slackSent ? 'Slack' : null,
          ]
            .filter(Boolean)
            .join(', ');
          showToast(`Added team ${created.teamName} (${created.ticketId}) · ${synced}.`);
        }}
      />

      {exportModalOpen && (
        <ExcelExportModal
          open={exportModalOpen}
          onClose={() => setExportModalOpen(false)}
          defaultFrom={activeTab === 'registrations' ? filters.from : dashFrom}
          defaultTo={activeTab === 'registrations' ? filters.to : dashTo}
          defaultRegistrationStatus={
            activeTab === 'cancelled'
              ? 'cancelled'
              : activeTab === 'registrations'
              ? filters.registrationStatus
              : 'all'
          }
          defaultVerificationStatus={
            activeTab === 'registrations' ? filters.verificationStatus : 'all'
          }
          onExported={(filename) => {
            showToast(`Downloaded ${filename}`);
          }}
        />
      )}

      <CancelConfirmModal
        registration={cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleConfirmCancel}
        loading={Boolean(actionLoadingId)}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className={`fixed bottom-5 right-5 z-[70] flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-2xl border text-xs font-semibold preserve-white ${
              toast.type === 'error'
                ? 'bg-rose-950/95 text-rose-100 border-rose-500/50'
                : 'bg-[#0F172A]/95 text-white border-[#00F0FF]/45'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-200 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminShell>
  );
}
