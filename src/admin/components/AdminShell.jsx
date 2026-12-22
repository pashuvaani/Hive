import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutGrid,
  Users,
  BarChart2,
  ArchiveX,
  Settings,
  LogOut,
  Search,
  Bell,
  ChevronDown,
  RefreshCw,
  Menu,
  X,
  Database,
  ExternalLink,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'registrations', label: 'Registrations', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'cancelled', label: 'Cancelled', icon: ArchiveX },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function AdminShell({
  activeTab,
  onSelectTab,
  adminEmail,
  onLogout,
  onQuickSearch,
  onRefresh,
  refreshing = false,
  pendingCount = 0,
  cancelledCount = 0,
  dbConnected = true,
  children,
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const currentLabel =
    NAV_ITEMS.find((i) => i.id === activeTab)?.label || 'Dashboard';

  const truncatedEmail =
    adminEmail && adminEmail.length > 24
      ? `${adminEmail.slice(0, 21)}...`
      : adminEmail || 'hivethehackathon@gmail.com';

  const getBadge = (id) => {
    if (id === 'registrations' && pendingCount > 0) {
      return {
        count: pendingCount,
        activeCls: 'bg-[#00F0FF]/20 text-[#00F0FF] border-[#00F0FF]/40',
        idleCls: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      };
    }
    if (id === 'cancelled' && cancelledCount > 0) {
      return {
        count: cancelledCount,
        activeCls: 'bg-white/15 text-slate-200 border-white/25',
        idleCls: 'bg-slate-800 text-slate-300 border-slate-700',
      };
    }
    return null;
  };

  return (
    <div className="admin-portal preserve-white relative min-h-screen flex bg-[#070B14] text-slate-100">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 left-1/3 w-[560px] h-[560px] rounded-full bg-[#00F0FF]/5 blur-[130px]" />
        <div className="absolute bottom-0 right-1/6 w-[460px] h-[460px] rounded-full bg-[#818CF8]/6 blur-[130px]" />
      </div>

      {/* Sticky Left Sidebar */}
      <aside className="relative z-20 hidden md:flex flex-col justify-between w-[236px] md:sticky md:top-0 md:h-screen shrink-0 bg-[#0B1120] border-r border-white/[0.08] px-3.5 py-4">
        <div className="space-y-6">
          {/* Brand Lockup */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className="w-full flex items-center gap-3 px-2 py-2 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] transition-colors cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(0,240,255,0.2)]">
              <img
                src="/images/hive-monogram-dark.png"
                alt="HIVE 2K27"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="text-[14px] font-extrabold tracking-tight text-white font-display leading-tight">
                HIVE <span className="text-[#00F0FF]">2K27</span>
              </div>
              <div className="text-[10px] font-bold tracking-[0.14em] uppercase text-slate-400 mt-0.5">
                Admin Console
              </div>
            </div>
          </button>

          {/* Navigation Links */}
          <div>
            <div className="px-2.5 mb-2 text-[10px] font-bold tracking-[0.14em] uppercase text-slate-500">
              Operations
            </div>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const badge = getBadge(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    className={`relative w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sidebarActivePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00F0FF]/15 via-[#38BDF8]/10 to-[#818CF8]/10 border border-[#00F0FF]/35 shadow-[0_0_20px_rgba(0,240,255,0.12)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2.5">
                      <Icon
                        className={`w-[17px] h-[17px] shrink-0 ${
                          isActive ? 'text-[#00F0FF]' : 'text-slate-400'
                        }`}
                        strokeWidth={2}
                      />
                      <span>{item.label}</span>
                    </span>
                    {badge && (
                      <span
                        className={`relative z-10 px-2 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums border ${
                          isActive ? badge.activeCls : badge.idleCls
                        }`}
                      >
                        {badge.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Status + Public Site + Logout */}
        <div className="space-y-2 pt-3 border-t border-white/[0.07]">
          <div
            className={`rounded-xl px-3 py-2.5 border flex items-center gap-2.5 ${
              dbConnected
                ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                : 'bg-amber-500/10 border-amber-500/25 text-amber-300'
            }`}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  dbConnected ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  dbConnected ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold leading-tight flex items-center gap-1.5">
                <Database className="w-3 h-3 shrink-0" />
                <span className="truncate">
                  {dbConnected ? 'MongoDB Live' : 'Memory Mode'}
                </span>
              </div>
              <div className="text-[10px] text-slate-400 truncate mt-0.5">
                {dbConnected ? 'Persistence active' : 'Local fallback'}
              </div>
            </div>
          </div>

          <Link
            to="/"
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-semibold text-slate-400 hover:text-[#00F0FF] hover:bg-white/[0.04] transition-colors"
          >
            <span>Public Website</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </Link>

          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-semibold text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs md:hidden"
          >
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-[252px] h-full bg-[#0B1120] text-slate-200 border-r border-white/10 px-4 py-5 flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                      <img
                        src="/images/hive-monogram-dark.png"
                        alt="HIVE 2K27"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-white font-display">
                        HIVE <span className="text-[#00F0FF]">2K27</span>
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Admin Console
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    const badge = getBadge(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelectTab(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#00F0FF]/15 text-white border border-[#00F0FF]/35'
                            : 'text-slate-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={`w-4 h-4 ${isActive ? 'text-[#00F0FF]' : ''}`}
                          />
                          <span>{item.label}</span>
                        </span>
                        {badge && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold border ${
                              isActive ? badge.activeCls : badge.idleCls
                            }`}
                          >
                            {badge.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-white/[0.04]"
                >
                  <span>Public Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area (Sticky Header + Natural Scroll Body) */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between gap-3 bg-[#0B1120]/90 backdrop-blur-xl border-b border-white/[0.08]">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-8 h-8 rounded-lg border border-slate-700 bg-slate-900 flex items-center justify-center text-slate-300 hover:text-white"
              aria-label="Open navigation menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-[12.5px] font-semibold text-slate-400 truncate">
              <span className="hidden sm:inline">HIVE Operations</span>
              <span className="hidden sm:inline text-slate-600">/</span>
              <span className="text-white font-bold">{currentLabel}</span>
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onQuickSearch}
              title="Search Registrations"
              className="h-8 px-3 rounded-lg bg-[#0F172A] hover:bg-slate-800 border border-slate-700/80 flex items-center gap-2 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span className="hidden sm:inline text-[12px] font-medium">
                Find team...
              </span>
            </button>

            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                disabled={refreshing}
                title="Refresh data"
                className="w-8 h-8 rounded-lg bg-[#0F172A] hover:bg-slate-800 border border-slate-700/80 flex items-center justify-center text-slate-400 hover:text-[#00F0FF] transition-colors cursor-pointer disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-[#00F0FF]' : ''}`}
                />
              </button>
            )}

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((p) => !p)}
                title="Notifications"
                className="relative w-8 h-8 rounded-lg bg-[#0F172A] hover:bg-slate-800 border border-slate-700/80 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5" />
                {pendingCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 ring-2 ring-[#0B1120]" />
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#0F172A] border border-slate-700/90 shadow-2xl p-4 z-50"
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Verification Queue
                      </span>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-slate-400 hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-xs text-slate-300 space-y-2.5">
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
                        <span className="font-bold text-amber-300">
                          {pendingCount} pending verification
                        </span>
                        <p className="text-slate-400 mt-0.5 leading-relaxed">
                          Review submitted teams under Registrations.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          onSelectTab('registrations');
                        }}
                        className="w-full py-2 rounded-xl bg-[#00F0FF] hover:bg-[#38BDF8] text-[#080C14] text-xs font-bold transition-colors cursor-pointer"
                      >
                        Review Registrations
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown Pill */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((p) => !p)}
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg bg-[#0F172A] border border-slate-700/80 hover:border-slate-600 transition-all cursor-pointer"
              >
                <span className="w-6 h-6 rounded-md bg-[#00F0FF]/15 border border-[#00F0FF]/35 text-[#00F0FF] flex items-center justify-center text-[11px] font-bold">
                  {(adminEmail || 'H')[0].toUpperCase()}
                </span>
                <span className="hidden sm:inline text-[12px] font-semibold text-slate-200">
                  {truncatedEmail}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-[#0F172A] border border-slate-700/90 shadow-2xl overflow-hidden z-50"
                  >
                    <div className="px-4 py-3.5 border-b border-slate-800 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-semibold text-white truncate">
                          {adminEmail}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">HIVE Administrator</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setProfileOpen(false)}
                        className="text-slate-400 hover:text-white p-0.5 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          onSelectTab('settings');
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                      >
                        <Settings className="w-4 h-4 text-slate-400" />
                        <span>Settings</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium text-slate-300 hover:bg-rose-500/15 hover:text-rose-300 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-slate-400" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Main Workspace Body */}
        <main className="flex-1 px-4 sm:px-6 py-5 sm:py-6">
          <div className="max-w-[1400px] w-full mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
