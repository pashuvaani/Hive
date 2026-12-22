import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Loader2, AlertCircle } from 'lucide-react';
import { adminApi } from '../adminApi';
import {
  ALLOWED_GENDERS,
  COURSE_OPTIONS,
  INDIAN_STATES,
  STREAM_OPTIONS,
  digitsOnly,
  formatIndianMobileWithHyphen,
  getCitiesForState,
  isValidCustomIndianCity,
  normalizeIndianMobileDigits,
  normalizeIndianState,
  resolveCityState,
  resolveCourse,
  resolveDepartmentStream,
  validateTeamName,
  validatePersonalName,
  validateEmailField,
  validateIndianMobile,
  validateGender,
  validateAge,
  validateNumericYear,
  validateMinText,
} from '../../utils/registrationValidation';

const INITIAL_FORM = {
  teamName: '',
  teamLeadName: '',
  teamLeadEmail: '',
  teamLeadPhone: '',
  teamLeadGender: '',
  teamLeadAge: '',
  alternatePhone: '',
  teamSize: '4',
  challengeTrack: 'OPEN',
  collegeName: '',
  state: '',
  city: '',
  customCity: '',
  cityState: '',
  collegeType: 'Government',
  departmentStream: 'Veterinary Science',
  customDepartmentStream: '',
  referralSource: 'GADVASU',
  member2Name: '',
  member2Gender: '',
  member2Age: '',
  member2Course: '',
  member2CustomCourse: '',
  member2Year: '',
  member3Name: '',
  member3Gender: '',
  member3Age: '',
  member3Course: '',
  member3CustomCourse: '',
  member3Year: '',
  member4Name: '',
  member4Gender: '',
  member4Age: '',
  member4Course: '',
  member4CustomCourse: '',
  member4Year: '',
  member5Name: '',
  member5Gender: '',
  member5Age: '',
  member5Course: '',
  member5CustomCourse: '',
  member5Year: '',
  member6Name: '',
  member6Gender: '',
  member6Age: '',
  member6Course: '',
  member6CustomCourse: '',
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
    let nextValue = value;
    if (name === 'teamLeadPhone' || name === 'alternatePhone') {
      nextValue = formatIndianMobileWithHyphen(value);
    } else if (name === 'teamLeadAge' || /^member[2-6]Age$/.test(name)) {
      nextValue = digitsOnly(value, 2);
    } else if (/^member[2-6]Year$/.test(name)) {
      nextValue = digitsOnly(value, 4);
    }
    const courseMatch = name.match(/^member([2-6])Course$/);

    setForm((prev) => ({
      ...prev,
      [name]: nextValue,
      ...(name === 'state' ? { city: '', customCity: '' } : {}),
      ...(name === 'city' && nextValue !== 'Other' ? { customCity: '' } : {}),
      ...(name === 'departmentStream' && nextValue !== 'Other'
        ? { customDepartmentStream: '' }
        : {}),
      ...(courseMatch && nextValue !== 'Other'
        ? { [`member${courseMatch[1]}CustomCourse`]: '' }
        : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Check required admin registration rules before calling the backend
    let validationError =
      validateTeamName(form.teamName) ||
      validatePersonalName(form.teamLeadName, 'Team leader name') ||
      validateEmailField(form.teamLeadEmail) ||
      validateIndianMobile(form.teamLeadPhone) ||
      (form.teamLeadGender ? validateGender(form.teamLeadGender, 'Leader gender') : '') ||
      (form.teamLeadAge ? validateAge(form.teamLeadAge, 'Leader age') : '') ||
      (form.alternatePhone.trim() ? validateIndianMobile(form.alternatePhone.trim()) : '') ||
      (form.departmentStream === 'Other'
        ? validateMinText(form.customDepartmentStream, 2, 'Custom stream')
        : '');

    if (!validationError && (form.state || form.city || form.customCity)) {
      if (!normalizeIndianState(form.state)) {
        validationError = 'Please select a valid Indian State / UT.';
      } else if (!form.city) {
        validationError = 'Please select a City / District in India.';
      } else if (form.city === 'Other' && !isValidCustomIndianCity(form.customCity)) {
        validationError = 'Please enter a valid Indian city / town name (letters only, min 2 chars).';
      }
    }

    if (!validationError) {
      for (const num of [2, 3, 4, 5, 6]) {
        if (form[`member${num}Name`]?.trim()) {
          validationError = validatePersonalName(form[`member${num}Name`], `Member ${num} name`);
          if (validationError) break;
        }
        if (form[`member${num}Gender`]) {
          validationError = validateGender(form[`member${num}Gender`], `Member ${num} gender`);
          if (validationError) break;
        }
        if (form[`member${num}Age`]?.trim()) {
          validationError = validateAge(form[`member${num}Age`], `Member ${num} age`);
          if (validationError) break;
        }
        if (form[`member${num}Course`] === 'Other') {
          validationError = validateMinText(
            form[`member${num}CustomCourse`],
            2,
            `Member ${num} custom course`
          );
          if (validationError) break;
        }
        if (form[`member${num}Year`]?.trim()) {
          validationError = validateNumericYear(form[`member${num}Year`], `Member ${num} year`);
          if (validationError) break;
        }
      }
    }

    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...form,
        teamLeadPhone: normalizeIndianMobileDigits(form.teamLeadPhone),
        alternatePhone: form.alternatePhone ? normalizeIndianMobileDigits(form.alternatePhone) : '',
        cityState: resolveCityState(form),
        departmentStream: resolveDepartmentStream(form),
        email: form.teamLeadEmail,
      };
      for (const num of [2, 3, 4, 5, 6]) {
        payload[`member${num}Course`] = resolveCourse(
          form[`member${num}Course`],
          form[`member${num}CustomCourse`]
        );
      }

      const res = await adminApi.createRegistration(payload);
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
    'w-full h-9 px-3 rounded-xl bg-[#080C14] border border-slate-700/90 text-[12.5px] text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00F0FF] disabled:opacity-50';
  const labelCls = 'block text-[11px] font-semibold text-slate-300 mb-1';

  return (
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
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl bg-[#0F172A] border border-slate-700/80 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.75)] overflow-hidden"
      >
        <div className="h-1 w-full bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8]" />
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-white font-display">
              Add New Registration
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Create a team record directly in the HIVE 2K27 database.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-500/30 px-3.5 py-2.5 text-xs font-medium text-rose-300">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Team & Leader */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#00F0FF] mb-3">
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
                <label className={labelCls}>Phone (10-digit) *</label>
                <input type="tel" inputMode="numeric" maxLength={11} name="teamLeadPhone" value={form.teamLeadPhone} onChange={handleChange} placeholder="98765-43210" className={inputCls} required />
              </div>
              <div>
                <label className={labelCls}>Alternate Phone (10-digit)</label>
                <input type="tel" inputMode="numeric" maxLength={11} name="alternatePhone" value={form.alternatePhone} onChange={handleChange} placeholder="98765-43210 (optional)" className={inputCls} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelCls}>Leader Gender</label>
                  <select name="teamLeadGender" value={form.teamLeadGender} onChange={handleChange} className={inputCls}>
                    <option value="">Select</option>
                    {ALLOWED_GENDERS.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Leader Age</label>
                  <input type="text" inputMode="numeric" maxLength={2} name="teamLeadAge" value={form.teamLeadAge} onChange={handleChange} placeholder="15–80" className={inputCls} />
                </div>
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
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#00F0FF] mb-3">
              Institution &amp; Verification
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={labelCls}>College Name</label>
                <input name="collegeName" value={form.collegeName} onChange={handleChange} placeholder="GADVASU Ludhiana" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>State / UT (India)</label>
                <select name="state" value={form.state} onChange={handleChange} className={inputCls}>
                  <option value="">Select Indian State</option>
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>City (India)</label>
                <select name="city" value={form.city} onChange={handleChange} disabled={!form.state} className={inputCls}>
                  <option value="">{form.state ? 'Select City' : 'Select State first'}</option>
                  {getCitiesForState(form.state).map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              {form.city === 'Other' && (
                <div>
                  <label className={labelCls}>Write City / Town *</label>
                  <input name="customCity" value={form.customCity} onChange={handleChange} placeholder="Enter city name" className={inputCls} required />
                </div>
              )}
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
                  {STREAM_OPTIONS.map((stream) => (
                    <option key={stream} value={stream}>{stream}</option>
                  ))}
                </select>
              </div>
              {form.departmentStream === 'Other' && (
                <div>
                  <label className={labelCls}>Write Stream *</label>
                  <input name="customDepartmentStream" value={form.customDepartmentStream} onChange={handleChange} placeholder="Enter custom stream" className={inputCls} required />
                </div>
              )}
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
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#00F0FF] mb-3">
              Team Members (2 to {form.teamSize})
            </h3>
            <div className="space-y-3">
              {(form.teamSize === '6'
                ? [2, 3, 4, 5, 6]
                : form.teamSize === '5'
                ? [2, 3, 4, 5]
                : [2, 3, 4]
              ).map((num) => {
                const isOtherCourse = form[`member${num}Course`] === 'Other';
                return (
                  <div key={num} className="p-3 rounded-2xl bg-[#080C14]/50 border border-slate-800 space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <input
                        name={`member${num}Name`}
                        value={form[`member${num}Name`]}
                        onChange={handleChange}
                        placeholder={`Member ${num} Name (min 4)`}
                        className={`${inputCls} sm:col-span-6`}
                      />
                      <select
                        name={`member${num}Gender`}
                        value={form[`member${num}Gender`]}
                        onChange={handleChange}
                        className={`${inputCls} sm:col-span-3`}
                      >
                        <option value="">Gender</option>
                        {ALLOWED_GENDERS.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={2}
                        name={`member${num}Age`}
                        value={form[`member${num}Age`]}
                        onChange={handleChange}
                        placeholder="Age (15-80)"
                        className={`${inputCls} sm:col-span-3`}
                      />
                      <select
                        name={`member${num}Course`}
                        value={form[`member${num}Course`]}
                        onChange={handleChange}
                        className={`${inputCls} ${isOtherCourse ? 'sm:col-span-4' : 'sm:col-span-8'}`}
                      >
                        <option value="">Select Course</option>
                        {COURSE_OPTIONS.map((course) => (
                          <option key={course} value={course}>{course}</option>
                        ))}
                      </select>
                      {isOtherCourse && (
                        <input
                          name={`member${num}CustomCourse`}
                          value={form[`member${num}CustomCourse`]}
                          onChange={handleChange}
                          placeholder="Write course name *"
                          className={`${inputCls} sm:col-span-4`}
                        />
                      )}
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        name={`member${num}Year`}
                        value={form[`member${num}Year`]}
                        onChange={handleChange}
                        placeholder="Year (1-6)"
                        className={`${inputCls} sm:col-span-4`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="h-9 px-5 rounded-xl bg-[#00F0FF] hover:bg-[#38BDF8] text-[#080C14] text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-70"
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
