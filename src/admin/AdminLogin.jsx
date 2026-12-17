import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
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
    <div className="admin-portal preserve-white relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-4 py-10 bg-[#080C14] text-slate-100">
      {/* Subtle Grid + Ambient Aura */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.08) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-32 w-[540px] h-[540px] rounded-full bg-[#00F0FF]/12 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          className="absolute -bottom-40 -right-28 w-[560px] h-[560px] rounded-full bg-[#818CF8]/12 blur-[120px]"
        />
      </div>

      {/* Centered Auth Card */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[410px] rounded-3xl bg-[#0F172A]/95 backdrop-blur-xl border border-slate-800 shadow-[0_24px_70px_-16px_rgba(0,0,0,0.75)] overflow-hidden"
      >
        <div className="bg-[#0B1120] px-7 sm:px-9 py-6 text-center border-b border-slate-800">
          <div className="w-13 h-13 rounded-2xl bg-white p-2 mx-auto flex items-center justify-center shadow-[0_0_24px_rgba(0,240,255,0.22)]">
            <img
              src="/images/hive-monogram-dark.png"
              alt="HIVE 2K27"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-white mt-3.5 font-display">
            HIVE <span className="text-[#00F0FF]">2K27</span> Admin
          </h1>
          <p className="text-[11px] text-slate-400 font-semibold tracking-[0.14em] uppercase mt-1">
            Operations Console
          </p>
        </div>

        <div className="px-7 sm:px-9 py-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -6, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -6, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-500/30 px-3.5 py-2.5 text-xs font-medium text-rose-300">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                    <span>{error}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label
                htmlFor="admin-email"
                className="block text-[12px] font-semibold text-slate-300 mb-1.5"
              >
                Admin Email
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter admin email"
                  className="w-full h-11 pl-10 pr-4 rounded-xl text-[13.5px] font-medium text-white bg-[#080C14] border border-slate-700/90 focus:border-[#00F0FF] focus:outline-none focus:ring-2 focus:ring-[#00F0FF]/15 transition-all placeholder:text-slate-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[12px] font-semibold text-slate-300 mb-1.5"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full h-11 pl-10 pr-10 rounded-xl text-[13.5px] font-medium text-white bg-[#080C14] border border-slate-700/90 focus:border-[#00F0FF] focus:outline-none focus:ring-2 focus:ring-[#00F0FF]/15 transition-all placeholder:text-slate-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 text-slate-400 hover:text-white transition-colors p-1 cursor-pointer"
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
              className="w-full h-11 mt-2 rounded-xl bg-[#00F0FF] hover:bg-[#38BDF8] text-[#080C14] text-[14px] font-bold shadow-[0_0_24px_rgba(0,240,255,0.25)] flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In to Console</span>
              )}
            </motion.button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-[11.5px] text-slate-500">
            <Link
              to="/"
              className="inline-flex items-center gap-1 font-semibold text-slate-400 hover:text-[#00F0FF] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Public Site</span>
            </Link>
            <span>Authorized Personnel Only</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
