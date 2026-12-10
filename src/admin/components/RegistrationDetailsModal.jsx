import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Clock, Ban, RotateCcw } from 'lucide-react';
import { formatIstDateTime } from '../adminApi';

function DetailField({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50/70 border border-slate-200/80 px-3.5 py-2.5">
      <div className="text-[9.5px] font-bold tracking-[0.09em] uppercase text-slate-400">
        {label}
      </div>
      <div className="text-[12.5px] font-semibold text-slate-800 mt-0.5 break-words">
        {value || '—'}
      </div>
    </div>
  );
}

export default function RegistrationDetailsModal({
  registration,
  onClose,
  onToggleVerification,
  onRequestCancel,
  onRestoreRegistration,
  actionLoading,
}) {
  if (!registration) return null;

  const isVerified = registration.verificationStatus === 'verified';
  const isCancelled = registration.registrationStatus === 'cancelled';

  const fields = [
    { label: 'TICKET ID', value: registration.ticketId },
    { label: 'EMAIL', value: registration.email || registration.teamLeadEmail },
    { label: 'TEAM NAME', value: registration.teamName },
    {
      label: 'NORMALIZED TEAM NAME',
      value:
        registration.normalizedTeamName ||
        (registration.teamName || '').toLowerCase(),
    },
    { label: 'TEAM LEAD NAME', value: registration.teamLeadName },
    { label: 'TEAM LEAD PHONE', value: registration.teamLeadPhone },
    {
      label: 'TEAM LEAD EMAIL',
      value: registration.teamLeadEmail || registration.email,
    },
    { label: 'TEAM SIZE', value: registration.teamSize },
    { label: 'CHALLENGE TRACK', value: registration.challengeTrack || 'OPEN' },
    { label: 'COLLEGE NAME', value: registration.collegeName },
    { label: 'CITY, STATE', value: registration.cityState },
    { label: 'ALTERNATE PHONE', value: registration.alternatePhone },
    { label: 'COLLEGE TYPE', value: registration.collegeType },
    { label: 'DEPARTMENT / STREAM', value: registration.departmentStream },
    { label: 'REFERRAL SOURCE', value: registration.referralSource },
    { label: 'MEMBER 2 FULL NAME', value: registration.member2Name },
    { label: 'MEMBER 2 COURSE', value: registration.member2Course },
    { label: 'MEMBER 2 YEAR', value: registration.member2Year },
    { label: 'MEMBER 3 FULL NAME', value: registration.member3Name },
    { label: 'MEMBER 3 COURSE', value: registration.member3Course },
    { label: 'MEMBER 3 YEAR', value: registration.member3Year },
    { label: 'MEMBER 4 FULL NAME', value: registration.member4Name },
    { label: 'MEMBER 4 COURSE', value: registration.member4Course },
    { label: 'MEMBER 4 YEAR', value: registration.member4Year },
    ...(Number(registration.teamSize) >= 5 || registration.member5Name
      ? [
          { label: 'MEMBER 5 FULL NAME', value: registration.member5Name },
          { label: 'MEMBER 5 COURSE', value: registration.member5Course },
          { label: 'MEMBER 5 YEAR', value: registration.member5Year },
        ]
      : []),
    ...(Number(registration.teamSize) >= 6 || registration.member6Name
      ? [
          { label: 'MEMBER 6 FULL NAME', value: registration.member6Name },
          { label: 'MEMBER 6 COURSE', value: registration.member6Course },
          { label: 'MEMBER 6 YEAR', value: registration.member6Year },
        ]
      : []),
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-[24px] bg-white border border-slate-200/80 shadow-[0_28px_70px_-15px_rgba(15,23,42,0.28)] overflow-hidden"
        >
          {/* Modal Header */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-start justify-between gap-4">
            <div>
              <h2
                className="text-lg font-extrabold text-slate-900 font-display"
                style={{ color: '#0F172A' }}
              >
                Registration details
              </h2>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">
                {registration.teamName} · {registration.ticketId} ·{' '}
                {formatIstDateTime(registration.createdAt)}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Grid Body */}
          <div className="p-6 overflow-y-auto space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {fields.map((f) => (
                <DetailField key={f.label} label={f.label} value={f.value} />
              ))}
            </div>

            {registration.additionalMembers && (
              <DetailField
                label="ADDITIONAL MEMBERS (5TH & 6TH)"
                value={registration.additionalMembers}
              />
            )}

            {isCancelled && (
              <div className="rounded-xl bg-rose-50/80 border border-rose-200 px-4 py-3 text-xs text-rose-800">
                <span className="font-bold">Cancelled:</span>{' '}
                {formatIstDateTime(registration.cancelledAt)}{' '}
                {registration.cancelReason ? `· ${registration.cancelReason}` : ''}
              </div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                  isVerified
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}
              >
                {isVerified ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <Clock className="w-3.5 h-3.5" />
                )}
                <span>{isVerified ? 'Verified' : 'Pending Verification'}</span>
              </span>
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                  isCancelled
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                {isCancelled ? 'Cancelled' : 'Submitted'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={actionLoading}
                onClick={() =>
                  onToggleVerification(
                    registration,
                    isVerified ? 'pending' : 'verified'
                  )
                }
                className={`h-9 px-3.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  isVerified
                    ? 'bg-white border-amber-200 text-amber-700 hover:bg-amber-50'
                    : 'bg-emerald-600 border-emerald-600 text-white preserve-white hover:bg-emerald-700'
                }`}
              >
                {isVerified ? 'Mark Pending' : 'Mark Verified'}
              </button>

              {!isCancelled ? (
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => onRequestCancel(registration)}
                  className="h-9 px-3.5 rounded-xl text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Ban className="w-3.5 h-3.5" />
                  <span>Cancel Registration</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => onRestoreRegistration(registration)}
                  className="h-9 px-3.5 rounded-xl text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Registration</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
