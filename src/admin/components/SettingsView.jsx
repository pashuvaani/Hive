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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-4 max-w-3xl"
    >
      <div>
        <h1 className="text-[22px] sm:text-[26px] font-extrabold tracking-tight text-white font-display leading-tight">
          Settings
        </h1>
        <p className="text-[13px] text-slate-400 mt-0.5">
          Manage your administrator account and inspect database connectivity.
        </p>
      </div>

      {/* Account & System Status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#0F172A]/95 border border-slate-800 p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/25 text-[#00F0FF] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
              Admin Identity
            </div>
            <div className="text-sm font-bold text-white mt-1 truncate">
              {adminEmail}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Role: HIVE Administrator</div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0F172A]/95 border border-slate-800 p-5 flex items-start gap-3.5">
          <div
            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
              dbConnected
                ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                : 'bg-amber-500/10 border-amber-500/25 text-amber-400'
            }`}
          >
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
              Database Status
            </div>
            <div className="text-sm font-bold text-white mt-1">
              {dbConnected ? 'MongoDB Connected' : 'In-Memory Fallback'}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {dbConnected
                ? 'Live persistence active'
                : 'Configure MONGODB_URI in backend/.env for persistent storage'}
            </div>
          </div>
        </div>
      </div>

      {/* Password Update Form */}
      <div className="rounded-2xl bg-[#0F172A]/95 border border-slate-800 p-6">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/25 flex items-center justify-center text-[#00F0FF]">
            <KeyRound className="w-4 h-4" />
          </div>
          <h2 className="text-[15px] font-bold text-white">
            Change Admin Password
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
          {feedback && (
            <div
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium border ${
                feedback.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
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
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-[#080C14] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-[#080C14] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-[#080C14] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="h-10 px-5 rounded-xl bg-[#00F0FF] hover:bg-[#38BDF8] text-[#080C14] text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-70"
          >
            {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>Update Password</span>
          </button>
        </form>
      </div>
    </motion.div>
  );
}
