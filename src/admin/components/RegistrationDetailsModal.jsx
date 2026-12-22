import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Clock, Ban, RotateCcw, Users, Building2, Ticket } from 'lucide-react';
import { formatIstDateTime } from '../adminApi';
import { formatIndianMobileWithHyphen } from '../../utils/registrationValidation';

function DetailField({ label, value }) {
  return (
    <div className="rounded-xl bg-[#080C14]/80 border border-slate-800 px-3.5 py-2.5">
      <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-slate-400">
        {label}
      </div>
      <div className="text-[12.5px] font-semibold text-slate-100 mt-0.5 break-words">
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

  const coreFields = [
    { label: 'Ticket ID', value: registration.ticketId },
    { label: 'Team Name', value: registration.teamName },
    { label: 'Challenge Track', value: registration.challengeTrack || 'OPEN' },
    { label: 'Team Size', value: `${registration.teamSize} members` },
    { label: 'Leader Name', value: registration.teamLeadName },
    { label: 'Leader Gender', value: registration.teamLeadGender },
    { label: 'Leader Age', value: registration.teamLeadAge },
    { label: 'Leader Email', value: registration.teamLeadEmail || registration.email },
    { label: 'Leader Phone', value: formatIndianMobileWithHyphen(registration.teamLeadPhone) },
    { label: 'Alternate Phone', value: registration.alternatePhone ? formatIndianMobileWithHyphen(registration.alternatePhone) : '' },
    { label: 'Referral Source', value: registration.referralSource },
  ];

  const institutionFields = [
    { label: 'College Name', value: registration.collegeName },
    { label: 'City, State', value: registration.cityState },
    { label: 'College Type', value: registration.collegeType },
    { label: 'Department / Stream', value: registration.departmentStream },
  ];

  const memberNums = [2, 3, 4];
  if (Number(registration.teamSize) >= 5 || registration.member5Name) memberNums.push(5);
  if (Number(registration.teamSize) >= 6 || registration.member6Name) memberNums.push(6);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-3xl bg-[#0F172A] border border-slate-700/80 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.75)] overflow-hidden"
        >
          <div className="h-1 w-full bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8]" />

          {/* Modal Header */}
          <div className="px-6 py-4 border-b border-slate-800 flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-extrabold text-white font-display">
                  {registration.teamName}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 font-mono text-[11px] font-bold text-[#00F0FF]">
                  {registration.ticketId}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-medium">
                Submitted {formatIstDateTime(registration.createdAt)}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Grouped Body */}
          <div className="p-6 overflow-y-auto space-y-6">
            {isCancelled && (
              <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-xs text-rose-300">
                <span className="font-bold">Cancelled:</span>{' '}
                {formatIstDateTime(registration.cancelledAt)}{' '}
                {registration.cancelReason ? `· ${registration.cancelReason}` : ''}
              </div>
            )}

            <section className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00F0FF]">
                <Ticket className="w-3.5 h-3.5" />
                <span>Team &amp; Contact</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {coreFields.map((f) => (
                  <DetailField key={f.label} label={f.label} value={f.value} />
                ))}
              </div>
            </section>

            <section className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00F0FF]">
                <Building2 className="w-3.5 h-3.5" />
                <span>Institution</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {institutionFields.map((f) => (
                  <DetailField key={f.label} label={f.label} value={f.value} />
                ))}
              </div>
            </section>

            <section className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00F0FF]">
                <Users className="w-3.5 h-3.5" />
                <span>Squad Members (2–{memberNums[memberNums.length - 1]})</span>
              </div>
              <div className="space-y-2">
                {memberNums.map((num) => (
                  <div
                    key={num}
                    className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 rounded-xl bg-[#080C14]/80 border border-slate-800 p-3"
                  >
                    <div className="sm:col-span-2">
                      <div className="text-[10px] font-bold uppercase text-slate-400">
                        Member {num}
                      </div>
                      <div className="text-xs font-semibold text-white mt-0.5">
                        {registration[`member${num}Name`] || '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase text-slate-400">
                        Gender / Age
                      </div>
                      <div className="text-xs font-medium text-slate-300 mt-0.5">
                        {[registration[`member${num}Gender`], registration[`member${num}Age`] ? `${registration[`member${num}Age`]} yrs` : ''].filter(Boolean).join(' · ') || '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase text-slate-400">
                        Course
                      </div>
                      <div className="text-xs font-medium text-slate-300 mt-0.5">
                        {registration[`member${num}Course`] || '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase text-slate-400">
                        Year
                      </div>
                      <div className="text-xs font-medium text-slate-300 mt-0.5">
                        {registration[`member${num}Year`] || '—'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {registration.additionalMembers && (
                <DetailField
                  label="Additional Members Note"
                  value={registration.additionalMembers}
                />
              )}
            </section>
          </div>

          {/* Modal Footer Actions */}
          <div className="px-6 py-4 border-t border-slate-800 bg-[#0B1120] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${
                  isVerified
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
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
                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${
                  isCancelled
                    ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                    : 'bg-[#00F0FF]/10 text-[#00F0FF] border-[#00F0FF]/25'
                }`}
              >
                {isCancelled ? 'Cancelled' : 'Active'}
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
                    ? 'bg-amber-500/15 border-amber-500/30 text-amber-300 hover:bg-amber-500/25'
                    : 'bg-emerald-500 border-emerald-500 text-[#080C14] font-bold hover:bg-emerald-400'
                }`}
              >
                {isVerified ? 'Mark Pending' : 'Mark Verified'}
              </button>

              {!isCancelled ? (
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => onRequestCancel(registration)}
                  className="h-9 px-3.5 rounded-xl text-xs font-semibold bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Ban className="w-3.5 h-3.5" />
                  <span>Cancel Registration</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => onRestoreRegistration(registration)}
                  className="h-9 px-3.5 rounded-xl text-xs font-semibold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 transition-colors cursor-pointer"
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
