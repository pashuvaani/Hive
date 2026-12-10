import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';
import { adminApi, setAdminSession } from './adminApi';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both admin email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await adminApi.login(email.trim(), password);
      setAdminSession(res.token, res.admin);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid admin credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-portal relative min-h-screen w-full overflow-hidden flex items-center justify-center px-4 py-10 bg-[#F4F5FB] text-slate-900">
      {/* Soft Ethereal Ambient Gradient & Rings (matching reference) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.55, 0.75, 0.55] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 -left-32 w-[560px] h-[560px] rounded-full bg-gradient-to-br from-[#BAE6FD]/70 via-[#C7D2FE]/60 to-transparent blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          className="absolute -bottom-40 -right-28 w-[580px] h-[580px] rounded-full bg-gradient-to-tl from-[#E0F2FE]/80 via-[#E0E7FF]/70 to-transparent blur-3xl"
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, rgba(99,102,241,0.06) 0, rgba(99,102,241,0.06) 180px, transparent 181px), radial-gradient(circle at 80% 75%, rgba(79,70,229,0.05) 0, rgba(79,70,229,0.05) 220px, transparent 221px)',
          }}
        />
      </div>

      {/* Centered Auth Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[400px] rounded-[24px] bg-white/95 backdrop-blur-xl border border-slate-200/70 shadow-[0_24px_64px_-16px_rgba(30,41,59,0.12)] px-8 py-9"
      >
        {/* Top Shield Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0284C7] via-[#2563EB] to-[#4F46E5] flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] preserve-white"
        >
          <ShieldCheck className="w-6 h-6 text-white" strokeWidth={2} />
        </motion.div>

        {/* Title */}
        <div className="text-center mt-5">
          <h1
            className="text-[22px] font-extrabold tracking-tight text-slate-900 font-display"
            style={{ color: '#0F172A' }}
          >
            HIVE 2K27
          </h1>
          <p className="text-[13px] text-slate-400 mt-1 font-medium">
            Admin Portal · Authorized access
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -6, height: 0 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                  <span>{error}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label
              htmlFor="admin-email"
              className="block text-[12px] font-semibold text-slate-700 mb-1.5"
            >
              Admin Email
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-[13.5px] font-medium text-slate-800 bg-[#EEF3FE]/70 focus:bg-white border border-slate-200/90 focus:border-[#3B82F6] focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[12px] font-semibold text-slate-700 mb-1.5"
            >
              Password
            </label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl text-[13.5px] font-medium text-slate-800 bg-[#EEF3FE]/40 focus:bg-white border border-slate-200/90 focus:border-[#3B82F6] focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 text-slate-400 hover:text-slate-600 transition-colors p-0.5 cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#4F46E5] hover:opacity-95 text-white preserve-white text-[14px] font-semibold shadow-[0_10px_24px_-6px_rgba(37,99,235,0.5)] flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <span>Admin Login</span>
            )}
          </motion.button>
        </form>

        <p className="text-[11.5px] text-slate-400 text-center mt-5 font-medium">
          HIVE 2K27 · Secure administrator sign-in
        </p>
      </motion.div>
    </div>
  );
}
