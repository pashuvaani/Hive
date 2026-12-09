import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Database, KeyRound, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { adminApi } from '../adminApi';

export default function SettingsView({ adminEmail, dbConnected }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!currentPassword || !newPassword) {
      setFeedback({ type: 'error', message: 'Please fill in all password fields.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedback({ type: 'error', message: 'New passwords do not match.' });
      return;
    }

    setSaving(true);
    try {
      const res = await adminApi.updatePassword(currentPassword, newPassword);
      setFeedback({ type: 'success', message: res.message || 'Password updated.' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to update password.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6 max-w-3xl"
    >
      <div>
        <div className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-slate-400">
          SYSTEM CONFIGURATION
        </div>
        <h1
          className="text-[28px] sm:text-[32px] font-extrabold tracking-tight text-slate-900 mt-1 font-display"
          style={{ color: '#0F172A' }}
        >
          Admin Settings
        </h1>
        <p className="text-[13.5px] text-slate-500 mt-0.5">
          Manage your administrator account and inspect database connectivity.
        </p>
      </div>

      {/* Account & System Status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white/95 border border-slate-200/75 p-5 shadow-xs flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Admin Identity
            </div>
            <div className="text-sm font-bold text-slate-900 mt-1 truncate">
              {adminEmail}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">Role: HIVE admin</div>
          </div>
        </div>

        <div className="rounded-2xl bg-white/95 border border-slate-200/75 p-5 shadow-xs flex items-start gap-3.5">
          <div
            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
              dbConnected
                ? 'bg-emerald-50 border-emerald-100 text-emerald-600'
                : 'bg-amber-50 border-amber-100 text-amber-600'
            }`}
          >
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Database Status
            </div>
            <div className="text-sm font-bold text-slate-900 mt-1">
              {dbConnected ? 'MongoDB Connected' : 'In-Memory Fallback'}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              {dbConnected
                ? 'Live persistence active'
                : 'Configure MONGODB_URI in backend/.env for persistent storage'}
            </div>
          </div>
        </div>
      </div>

      {/* Password Update Form */}
      <div className="rounded-[22px] bg-white/95 border border-slate-200/75 p-6 shadow-xs">
        <div className="flex items-center gap-2.5 mb-5">
          <KeyRound className="w-4 h-4 text-indigo-600" />
          <h2
            className="text-[15px] font-bold text-slate-900"
            style={{ color: '#0F172A' }}
          >
            Change Admin Password
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
          {feedback && (
            <div
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium border ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-slate-50 focus:bg-white border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-indigo-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-slate-50 focus:bg-white border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-indigo-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-slate-50 focus:bg-white border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-indigo-400"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="h-10 px-5 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#4F46E5] hover:opacity-95 text-white preserve-white text-xs font-semibold shadow-sm flex items-center gap-2 transition-opacity cursor-pointer disabled:opacity-70"
          >
            {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>Update Password</span>
          </button>
        </form>
      </div>
    </motion.div>
  );
}
