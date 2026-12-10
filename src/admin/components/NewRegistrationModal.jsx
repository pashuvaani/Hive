import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Loader2, AlertCircle } from 'lucide-react';
import { adminApi } from '../adminApi';
import {
  validateTeamName,
  validatePersonalName,
  validateEmailField,
  validateIndianMobile,
  validateAcademicYear,
  getActiveMemberKeys,
} from '../../utils/registrationValidation';

const INITIAL_FORM = {
  teamName: '',
  teamLeadName: '',
  teamLeadEmail: '',
  teamLeadPhone: '',
  alternatePhone: '',
  teamSize: '4',
  challengeTrack: 'OPEN',
  collegeName: '',
  cityState: '',
  collegeType: 'Government',
  departmentStream: 'Veterinary Science',
  referralSource: 'GADVASU',
  member2Name: '',
  member2Course: '',
  member2Year: '',
  member3Name: '',
  member3Course: '',
  member3Year: '',
  member4Name: '',
  member4Course: '',
  member4Year: '',
  member5Name: '',
  member5Course: '',
  member5Year: '',
  member6Name: '',
  member6Course: '',
  member6Year: '',
  verificationStatus: 'pending',
};

export default function NewRegistrationModal({ open, onClose, onCreated }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Check required admin registration rules and numeric year rule (when year is entered)
    const activeKeys = getActiveMemberKeys(form.teamSize);
    let memberYearError = '';
    for (const key of activeKeys) {
      const yr = String(form[`member${key}Year`] ?? '').trim();
      if (yr) {
        memberYearError = validateAcademicYear(yr, `Member ${key} year`);
        if (memberYearError) break;
      }
    }

    const validationError =
      validateTeamName(form.teamName) ||
      validatePersonalName(form.teamLeadName, 'Team leader name') ||
      validateEmailField(form.teamLeadEmail) ||
      validateIndianMobile(form.teamLeadPhone) ||
      (form.alternatePhone.trim() ? validateIndianMobile(form.alternatePhone.trim()) : '') ||
      memberYearError;

    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const res = await adminApi.createRegistration({
        ...form,
        email: form.teamLeadEmail,
      });
      setForm(INITIAL_FORM);
      onCreated(res.data, res);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to add registration.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'w-full h-9 px-3 rounded-xl bg-slate-50/80 focus:bg-white border border-slate-200 text-[12.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10';
  const labelCls = 'block text-[11px] font-semibold text-slate-600 mb-1';

  return (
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
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-[24px] bg-white border border-slate-200/80 shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2
              className="text-lg font-extrabold text-slate-900 font-display"
              style={{ color: '#0F172A' }}
            >
              Add New Registration
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Create a team record directly in the HIVE 2K27 database.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          {/* Team & Leader */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-3"
              style={{ color: '#4F46E5' }}
            >
              Team &amp; Leader Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={labelCls}>Team Name *</label>
                <input name="teamName" value={form.teamName} onChange={handleChange} placeholder="e.g. BioCoders" className={inputCls} required />
              </div>
              <div>
                <label className={labelCls}>Team Leader Name *</label>
                <input name="teamLeadName" value={form.teamLeadName} onChange={handleChange} placeholder="Full name" className={inputCls} required />
              </div>
              <div>
                <label className={labelCls}>Team Leader Email *</label>
                <input type="email" name="teamLeadEmail" value={form.teamLeadEmail} onChange={handleChange} placeholder="leader@example.com" className={inputCls} required />
              </div>
              <div>
                <label className={labelCls}>Phone *</label>
                <input name="teamLeadPhone" value={form.teamLeadPhone} onChange={handleChange} placeholder="10-digit mobile" className={inputCls} required />
              </div>
              <div>
                <label className={labelCls}>Alternate Phone</label>
                <input name="alternatePhone" value={form.alternatePhone} onChange={handleChange} placeholder="Optional" className={inputCls} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelCls}>Team Size</label>
                  <select name="teamSize" value={form.teamSize} onChange={handleChange} className={inputCls}>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Track</label>
                  <input name="challengeTrack" value={form.challengeTrack} onChange={handleChange} placeholder="OPEN" className={inputCls} />
                </div>
              </div>
            </div>
          </div>

          {/* College */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-3"
              style={{ color: '#4F46E5' }}
            >
              Institution &amp; Verification
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={labelCls}>College Name</label>
                <input name="collegeName" value={form.collegeName} onChange={handleChange} placeholder="GADVASU Ludhiana" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>City, State</label>
                <input name="cityState" value={form.cityState} onChange={handleChange} placeholder="Ludhiana, Punjab" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>College Type</label>
                <select name="collegeType" value={form.collegeType} onChange={handleChange} className={inputCls}>
                  <option value="Government">Government</option>
                  <option value="Private">Private</option>
                  <option value="Deemed University">Deemed University</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Department / Stream</label>
                <select name="departmentStream" value={form.departmentStream} onChange={handleChange} className={inputCls}>
                  <option value="Veterinary Science">Veterinary Science</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Computer Science / IT">Computer Science / IT</option>
                  <option value="Biotechnology">Biotechnology</option>
                  <option value="Life Sciences">Life Sciences</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Referral Source</label>
                <select name="referralSource" value={form.referralSource} onChange={handleChange} className={inputCls}>
                  <option value="GADVASU">GADVASU</option>
                  <option value="PashuVaani">PashuVaani</option>
                  <option value="College">College</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Friends">Friends</option>
                  <option value="Faculty">Faculty</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Initial Verification</label>
                <select name="verificationStatus" value={form.verificationStatus} onChange={handleChange} className={inputCls}>
                  <option value="pending">Pending</option>
                  <option value="verified">Verified</option>
                </select>
              </div>
            </div>
          </div>

          {/* Members */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-3"
              style={{ color: '#4F46E5' }}
            >
              Team Members (2 to {form.teamSize})
            </h3>
            <div className="space-y-2.5">
              {(form.teamSize === '6'
                ? [2, 3, 4, 5, 6]
                : form.teamSize === '5'
                ? [2, 3, 4, 5]
                : [2, 3, 4]
              ).map((num) => (
                <div key={num} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    name={`member${num}Name`}
                    value={form[`member${num}Name`]}
                    onChange={handleChange}
                    placeholder={`Member ${num} Name`}
                    className={inputCls}
                  />
                  <input
                    name={`member${num}Course`}
                    value={form[`member${num}Course`]}
                    onChange={handleChange}
                    placeholder={`Member ${num} Course`}
                    className={inputCls}
                  />
                  <input
                    name={`member${num}Year`}
                    value={form[`member${num}Year`]}
                    onChange={handleChange}
                    placeholder={`Member ${num} Year`}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="h-9 px-5 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#4F46E5] hover:opacity-95 text-white preserve-white text-xs font-semibold shadow-sm flex items-center gap-1.5 cursor-pointer disabled:opacity-70"
            >
              {submitting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Plus className="w-3.5 h-3.5" />
              )}
              <span>Create Registration</span>
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
