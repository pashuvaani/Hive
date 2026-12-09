import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Ban, X, Loader2 } from 'lucide-react';

export default function CancelConfirmModal({
  registration,
  onClose,
  onConfirm,
  loading,
}) {
  const [reason, setReason] = useState('');

  if (!registration) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(registration, reason.trim() || 'Cancelled by Admin');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-[22px] bg-white border border-slate-200 shadow-2xl overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center">
              <Ban className="w-4 h-4" />
            </span>
            <h3
              className="text-sm font-bold text-slate-900"
              style={{ color: '#0F172A' }}
            >
              Cancel Registration
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            Are you sure you want to cancel registration for{' '}
            <span className="font-bold text-slate-900">{registration.teamName}</span>{' '}
            (<span className="font-mono text-indigo-600">{registration.ticketId}</span>)?
            You can restore it anytime from the Cancelled tab.
          </p>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Cancellation Reason (optional)
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Duplicate entry or team requested withdrawal"
              className="w-full h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-rose-400"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
            >
              Keep Active
            </button>
            <button
              type="submit"
              disabled={loading}
              className="h-9 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white preserve-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-70"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Confirm Cancel</span>
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
