import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutGrid,
  Users,
  BarChart2,
  ArchiveX,
  Settings,
  ShieldCheck,
  LogOut,
  Search,
  Bell,
  ChevronDown,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'registrations', label: 'Registrations', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'cancelled', label: 'Cancelled', icon: ArchiveX },
];

export default function AdminShell({
  activeTab,
  onSelectTab,
  adminEmail,
  onLogout,
  onQuickSearch,
  pendingCount = 0,
  dbConnected = true,
  children,
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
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
    NAV_ITEMS.find((i) => i.id === activeTab)?.label ||
    (activeTab === 'settings' ? 'Settings' : 'Dashboard');

  const truncatedEmail =
    adminEmail && adminEmail.length > 16
      ? `${adminEmail.slice(0, 12)}...`
      : adminEmail || 'admin@hive.in';

  return (
    <div className="admin-portal relative min-h-screen flex bg-[#F5F6FC] text-slate-900 overflow-x-hidden">
      {/* Subtle Ambient Background Gradient matching HIVE palette */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 left-1/4 w-[620px] h-[620px] rounded-full bg-gradient-to-br from-[#BAE6FD]/55 via-[#C7D2FE]/45 to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-1/6 w-[520px] h-[520px] rounded-full bg-gradient-to-tl from-[#DBEAFE]/55 via-[#E0E7FF]/45 to-transparent blur-3xl" />
      </div>

      {/* Left Slim Icon Sidebar */}
      <aside className="relative z-20 hidden md:flex flex-col items-center justify-between w-[72px] shrink-0 bg-white/85 backdrop-blur-xl border-r border-slate-200/75 py-5">
        <div className="flex flex-col items-center gap-6 w-full">
          {/* HIVE Monogram (Top-Left Corner) */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className="w-12 h-14 flex items-center justify-center overflow-visible hover:scale-105 transition-transform cursor-pointer"
            title="HIVE 2K27 Dashboard"
          >
            <img
              src="/images/hive-admin-logo.png"
              onError={(e) => {
                e.currentTarget.src = '/images/hive-monogram.png';
              }}
              alt="HIVE 2K27"
              className="w-full h-full object-contain drop-shadow-xs"
            />
          </button>

          {/* Main Navigation Icons */}
          <nav className="flex flex-col items-center gap-2.5 w-full px-3">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  title={item.label}
                  className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0284C7]'
                      : 'text-slate-400 hover:text-[#0284C7] hover:bg-sky-50/90'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebarActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-200/80 shadow-xs"
                    />
                  )}
                  <motion.span
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    className="relative z-10 flex items-center justify-center"
                  >
                    <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                  </motion.span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onSelectTab('settings')}
              title="Settings"
              className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                activeTab === 'settings'
                  ? 'text-[#0284C7]'
                  : 'text-slate-400 hover:text-[#0284C7] hover:bg-sky-50/90'
              }`}
            >
              {activeTab === 'settings' && (
                <motion.span
                  layoutId="sidebarActivePill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-200/80 shadow-xs"
                />
              )}
              <motion.span
                whileHover={{ rotate: 25, scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                className="relative z-10 flex items-center justify-center"
              >
                <Settings className="w-[18px] h-[18px]" strokeWidth={2} />
              </motion.span>
            </button>
          </nav>
        </div>

        {/* Bottom Status & Logout */}
        <div className="flex flex-col items-center gap-3">
          <div
            title={dbConnected ? 'MongoDB Connected & Secured' : 'In-Memory Fallback Mode'}
            className={`w-9 h-9 rounded-full flex items-center justify-center border ${
              dbConnected
                ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                : 'bg-amber-50 border-amber-200 text-amber-600'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Logout"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-[17px] h-[17px]" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-7 flex items-center justify-between gap-4 bg-white/70 backdrop-blur-xl border-b border-slate-200/70">
          {/* Left Page Title */}
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/images/hive-admin-logo.png"
              onError={(e) => {
                e.currentTarget.src = '/images/hive-monogram.png';
              }}
              alt="HIVE 2K27"
              className="w-9 h-10 md:hidden object-contain"
            />
            <div className="min-w-0">
              <div className="text-[10px] font-bold tracking-[0.14em] uppercase text-slate-400 leading-none">
                HIVE 2K27 · ADMIN
              </div>
              <div className="text-[15px] font-bold text-slate-900 leading-tight mt-0.5 truncate">
                {currentLabel}
              </div>
            </div>
          </div>

          {/* Center Pill Tabs */}
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/95 border border-slate-200/90 shadow-xs">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={!isActive ? { y: -1 } : undefined}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSelectTab(item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white preserve-white'
                      : 'text-slate-600 hover:text-[#0284C7] hover:bg-sky-50/90'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="topNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#4F46E5] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              );
            })}
          </nav>

          {/* Right Action Icons + Profile Dropdown */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onQuickSearch}
              title="Search Registrations"
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100/80 transition-colors cursor-pointer"
            >
              <Search className="w-[17px] h-[17px]" />
            </button>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((p) => !p)}
                title="Notifications"
                className="relative w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <Bell className="w-[17px] h-[17px]" />
                {pendingCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200/90 shadow-xl p-4 z-50"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Operations Feed
                      </span>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-xs text-slate-600 space-y-2">
                      <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/70">
                        <span className="font-semibold text-amber-800">
                          {pendingCount} pending verification
                        </span>
                        <p className="text-amber-700/80 mt-0.5">
                          Review submitted teams under Registrations.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          onSelectTab('registrations');
                        }}
                        className="w-full py-1.5 rounded-lg bg-gradient-to-r from-[#0284C7] to-[#4F46E5] text-white preserve-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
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
                className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white border border-slate-200/80 shadow-xs hover:border-slate-300 transition-all cursor-pointer"
              >
                <span className="w-6 h-6 rounded-full bg-[#EEF0FF] text-[#5B4CE2] flex items-center justify-center text-[11px] font-bold">
                  {(adminEmail || 'H')[0].toUpperCase()}
                </span>
                <span className="hidden sm:inline text-[12px] font-medium text-slate-700">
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
                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-slate-200/90 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)] overflow-hidden z-50"
                  >
                    <div className="px-4 py-3.5 border-b border-slate-100 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-semibold text-slate-900 truncate">
                          {adminEmail}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">HIVE admin</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setProfileOpen(false)}
                        className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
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
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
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
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-slate-400" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => onSelectTab('settings')}
              title="Settings"
              className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100/80 transition-colors cursor-pointer"
            >
              <Settings className="w-[17px] h-[17px]" />
            </button>
          </div>
        </header>

        {/* Mobile Pill Nav */}
        <div className="lg:hidden px-4 pt-3 flex items-center gap-1.5 overflow-x-auto">
          {[...NAV_ITEMS, { id: 'settings', label: 'Settings' }].map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0284C7] to-[#4F46E5] text-white preserve-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-[#0284C7] hover:bg-sky-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-7 py-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
