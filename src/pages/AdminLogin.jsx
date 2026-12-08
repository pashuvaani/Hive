import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Loader2, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import './AdminPanel.css';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      try {
        const response = await fetch('/api/admin/verify', {
          method: 'GET',
          credentials: 'include',
        });
        if (active && response.ok) {
          navigate('/admin/dashboard', { replace: true });
          return;
        }
      } catch {
        // Not authenticated yet
      } finally {
        if (active) setIsCheckingSession(false);
      }
    };

    checkSession();
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Please enter both admin email and password.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: trimmedEmail, password }),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok || !data.success) {
        setError(data.message || 'Invalid admin email or password.');
        setIsSubmitting(false);
        return;
      }

      navigate('/admin/dashboard', { replace: true });
    } catch {
      setError('Unable to reach the authentication server. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (isCheckingSession) {
    return (
      <div className="hive-admin-login">
        <div className="flex items-center gap-3 text-blue-600 text-sm font-mono">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Verifying admin session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="hive-admin-login">
      <div className="admin-login__card">
        <div className="mb-8 text-center">
          <div className="admin-login__mark mx-auto mb-4">
            <ShieldCheck size={34} />
          </div>

          <h1 className="text-3xl font-bold">HIVE 2K27</h1>
          <p className="mt-2">Admin Portal · Authorized access</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {error && (
            <div className="flex items-start gap-2.5 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-300">
              <AlertCircle size={18} className="mt-0.5 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label htmlFor="admin-email">Admin Email</label>
            <div className="admin-login__field flex items-center px-3">
              <Mail size={18} className="text-blue-600 shrink-0" />
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter admin email"
                autoComplete="email"
                required
                className="w-full bg-transparent p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password">Password</label>
            <div className="admin-login__field flex items-center px-3">
              <LockKeyhole size={18} className="text-blue-600 shrink-0" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter password"
                autoComplete="current-password"
                required
                className="w-full bg-transparent p-3 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="text-gray-400 hover:text-blue-600 transition cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="admin-login__submit w-full flex items-center justify-center gap-2 font-bold disabled:opacity-70 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <span>Admin Login</span>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs">
          HIVE 2K27 · Secure administrator sign-in
        </p>
      </div>
    </div>
  );
}
