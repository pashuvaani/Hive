import React, { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, Check, LoaderCircle, X } from "lucide-react";
import { PROBLEM_STATEMENTS } from "../../data/problemStatementsData.js";
import {
  ALLOWED_COLLEGE_TYPES,
  ALLOWED_DEPARTMENT_STREAMS,
  validateStep1Fields,
  validateStep2Fields,
  validateStep3Fields,
  validateStep4Fields,
  formatAdditionalMembers
} from "../../utils/registrationValidation.js";

const REFERRAL_SOURCES = ["College", "Social Media", "Friends", "Faculty", "PashuVaani", "GADVASU"];
const challengeTracks = ["OPEN", "OPEN-PROPOSAL", ...PROBLEM_STATEMENTS.map(item => item.code)];
const teamSizes = ["4", "5", "6"];

function createInitialRegistration() {
  return {
    email: "",
    teamName: "",
    teamLeadName: "",
    teamLeadPhone: "",
    teamLeadEmail: "",
    teamSize: "4",
    challengeTrack: "OPEN",
    collegeName: "",
    cityState: "",
    alternatePhone: "",
    collegeType: ALLOWED_COLLEGE_TYPES[0],
    departmentStream: ALLOWED_DEPARTMENT_STREAMS[0],
    referralSource: REFERRAL_SOURCES[5],
    member2Name: "",
    member2Course: "",
    member2Year: "",
    member3Name: "",
    member3Course: "",
    member3Year: "",
    member4Name: "",
    member4Course: "",
    member4Year: "",
    member5Name: "",
    member5Course: "",
    member5Year: "",
    member6Name: "",
    member6Course: "",
    member6Year: "",
    detailsCorrect: "No",
    agreeParticipate: "No",
    declarationAccepted: false
  };
}

function useEscapeToClose(onClose, open) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = event => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open]);
}

function ModalFrame({ title, description, onClose, children, size = "max-w-3xl" }) {
  const reducedMotion = useReducedMotion();
  useEscapeToClose(onClose, true);

  return (
    <motion.div
      className="admin-modal-backdrop"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={event => event.target === event.currentTarget && onClose()}
    >
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-dialog-title"
        className={`admin-modal ${size}`}
        initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.99 }}
        transition={{ duration: reducedMotion ? 0 : 0.2 }}
      >
        <header className="admin-modal-header">
          <div>
            <h2 id="admin-dialog-title">{title}</h2>
            {description && <p>{description}</p>}
          </div>
          <button type="button" className="admin-icon-button" onClick={onClose} aria-label="Close dialog">
            <X size={19} />
          </button>
        </header>
        {children}
      </motion.section>
    </motion.div>
  );
}

function Field({ label, name, value, onChange, error, type = "text", required = true, placeholder, options, className = "", multiline = false }) {
  const id = `manual-${name}`;
  const commonProps = {
    id,
    name,
    value,
    onChange,
    required,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    className: `admin-control ${error ? "has-error" : ""} ${className}`
  };

  return (
    <label className="admin-form-field">
      <span>{label}{required && <i aria-hidden="true"> *</i>}</span>
      {options ? (
        <select {...commonProps}>
          {options.map(option => {
            const item = typeof option === "string" ? { value: option, label: option } : option;
            return <option key={item.value} value={item.value}>{item.label}</option>;
          })}
        </select>
      ) : multiline ? (
        <textarea {...commonProps} rows={3} placeholder={placeholder} />
      ) : (
        <input {...commonProps} type={type} placeholder={placeholder} />
      )}
      {error && <small id={`${id}-error`} className="admin-field-error">{error}</small>}
    </label>
  );
}

function FormSection({ title, subtitle, children }) {
  return (
    <section className="admin-form-section">
      <div className="mb-4">
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function createIdempotencyKey() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID().replace(/-/g, "");
  }
  return `${Date.now()}${Math.random().toString(36).slice(2, 14)}`;
}

export function ManualRegistrationDialog({ onClose, onCreated }) {
  const [form, setForm] = useState(createInitialRegistration);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = event => {
    const { name, value, checked, type } = event.target;
    setForm(current => ({
      ...current,
      [name]: type === "checkbox" ? checked : value
    }));
    setErrors(current => ({ ...current, [name]: "" }));
    setSubmitError("");
  };

  const validate = () => {
    const nextErrors = {
      ...validateStep1Fields(form),
      ...validateStep2Fields(form),
      ...validateStep3Fields(form),
      ...validateStep4Fields(form)
    };
    if (form.detailsCorrect !== "Yes") nextErrors.detailsCorrect = "Confirm the registration details are accurate.";
    if (form.agreeParticipate !== "Yes") nextErrors.agreeParticipate = "Confirm the team agrees to participate.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async event => {
    event.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    setSubmitError("");
    const payload = {
      ...form,
      teamSize: String(form.teamSize),
      additionalMembers: formatAdditionalMembers(form),
      idempotencyKey: createIdempotencyKey()
    };

    try {
      const duplicateResponse = await fetch("/api/registrations/check-duplicates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teamName: payload.teamName,
          email: payload.email,
          teamLeadEmail: payload.teamLeadEmail,
          teamLeadPhone: payload.teamLeadPhone
        })
      });
      const duplicateData = await duplicateResponse.json().catch(() => ({}));
      if (duplicateResponse.status === 409 || duplicateData.duplicate) {
        setSubmitError(duplicateData.message || "A registration already exists for these team/contact details.");
        setSubmitting(false);
        return;
      }
      if (!duplicateResponse.ok) {
        throw new Error(duplicateData.message || "Unable to check for duplicate registrations.");
      }

      const response = await fetch("/api/admin/registrations", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        if (data.errors && typeof data.errors === "object") setErrors(current => ({ ...current, ...data.errors }));
        throw new Error(data.message || "Unable to save this registration.");
      }

      onCreated(data);
    } catch (error) {
      setSubmitError(error.message || "Unable to save this registration.");
    } finally {
      setSubmitting(false);
    }
  };

  const trackOptions = useMemo(() => challengeTracks.map(track => {
    const statement = PROBLEM_STATEMENTS.find(item => item.code === track);
    return { value: track, label: statement ? `${statement.code} · ${statement.title}` : track === "OPEN" ? "Open / Decide Later" : "Open Proposal" };
  }), []);

  return (
    <ModalFrame
      title="Add registration"
      description="Create a participant record directly in MongoDB. All required public registration fields are validated."
      onClose={onClose}
      size="max-w-5xl"
    >
      <form className="admin-modal-body space-y-4" onSubmit={handleSubmit} noValidate>
        {submitError && <p className="admin-inline-error">{submitError}</p>}

        <FormSection title="Team and leader" subtitle="Contact details are checked against existing registrations.">
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Team name" name="teamName" value={form.teamName} onChange={update} error={errors.teamName} />
            <Field label="Primary email" name="email" type="email" value={form.email} onChange={update} error={errors.email} />
            <Field label="Team leader name" name="teamLeadName" value={form.teamLeadName} onChange={update} error={errors.teamLeadName} />
            <Field label="Team leader email" name="teamLeadEmail" type="email" value={form.teamLeadEmail} onChange={update} error={errors.teamLeadEmail} />
            <Field label="Team leader phone" name="teamLeadPhone" type="tel" value={form.teamLeadPhone} onChange={update} error={errors.teamLeadPhone} placeholder="10-digit mobile number" />
            <Field label="Team size" name="teamSize" value={form.teamSize} onChange={update} error={errors.teamSize} options={teamSizes} />
            <Field label="Challenge track" name="challengeTrack" value={form.challengeTrack} onChange={update} error={errors.challengeTrack} options={trackOptions} className="md:col-span-2" />
          </div>
        </FormSection>

        <FormSection title="College and location">
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="College name" name="collegeName" value={form.collegeName} onChange={update} error={errors.collegeName} />
            <Field label="City and state" name="cityState" value={form.cityState} onChange={update} error={errors.cityState} />
            <Field label="Alternate phone" name="alternatePhone" type="tel" value={form.alternatePhone} onChange={update} error={errors.alternatePhone} />
            <Field label="College type" name="collegeType" value={form.collegeType} onChange={update} error={errors.collegeType} options={ALLOWED_COLLEGE_TYPES} />
            <Field label="Department / stream" name="departmentStream" value={form.departmentStream} onChange={update} error={errors.departmentStream} options={ALLOWED_DEPARTMENT_STREAMS} />
            <Field label="Referral source" name="referralSource" value={form.referralSource} onChange={update} error={errors.referralSource} options={REFERRAL_SOURCES} />
          </div>
        </FormSection>

        <FormSection title="Team members" subtitle="Members 5 and 6 are required only when included in the selected team size.">
          <div className="space-y-3">
            {["2", "3", "4", "5", "6"].map(number => {
              const required = Number(number) <= Number(form.teamSize);
              return (
              <div key={number} className="grid gap-3 md:grid-cols-[100px_1fr_1fr_150px]">
                <p className="pt-3 text-sm font-semibold text-indigo-600">Member {number}</p>
                <Field label="Full name" name={`member${number}Name`} value={form[`member${number}Name`]} onChange={update} error={errors[`member${number}Name`]} required={required} />
                <Field label="Course" name={`member${number}Course`} value={form[`member${number}Course`]} onChange={update} error={errors[`member${number}Course`]} required={required} />
                <Field label="Year" name={`member${number}Year`} value={form[`member${number}Year`]} onChange={update} error={errors[`member${number}Year`]} required={required} />
              </div>
              );
            })}
            {errors.additionalMembers && (
              <p className="admin-field-error">{errors.additionalMembers}</p>
            )}
          </div>
        </FormSection>

        <FormSection title="Required confirmations">
          <div className="grid gap-2 sm:grid-cols-2">
            <label className="admin-check-row">
              <input type="checkbox" name="detailsCorrect" checked={form.detailsCorrect === "Yes"} onChange={event => setForm(current => ({ ...current, detailsCorrect: event.target.checked ? "Yes" : "No" }))} />
              <span>I confirm that the submitted details are accurate.</span>
            </label>
            <label className="admin-check-row">
              <input type="checkbox" name="agreeParticipate" checked={form.agreeParticipate === "Yes"} onChange={event => setForm(current => ({ ...current, agreeParticipate: event.target.checked ? "Yes" : "No" }))} />
              <span>The team agrees to participate in HIVE 2K27.</span>
            </label>
            <label className="admin-check-row sm:col-span-2">
              <input type="checkbox" name="declarationAccepted" checked={form.declarationAccepted} onChange={update} />
              <span>I accept the participation declaration and animal-welfare guidelines.</span>
            </label>
          </div>
          {(errors.detailsCorrect || errors.agreeParticipate || errors.declaration) && (
            <p className="admin-field-error mt-2">{errors.declaration || errors.detailsCorrect || errors.agreeParticipate}</p>
          )}
        </FormSection>

        <footer className="admin-modal-footer">
          <button type="button" className="admin-button admin-button-soft" onClick={onClose} disabled={submitting}>Cancel</button>
          <button type="submit" className="admin-button admin-button-primary" disabled={submitting}>
            {submitting ? <><LoaderCircle size={16} className="animate-spin" /> Saving...</> : <><Check size={16} /> Save registration</>}
          </button>
        </footer>
      </form>
    </ModalFrame>
  );
}

export function CancellationDialog({ registrations, onClose, onConfirm, submitting }) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const bulk = registrations.length > 1;

  const submit = event => {
    event.preventDefault();
    if (reason.trim().length < 3) {
      setError("Enter a cancellation reason (at least 3 characters).");
      return;
    }
    onConfirm(reason.trim());
  };

  return (
    <ModalFrame
      title={bulk ? `Cancel ${registrations.length} registrations?` : "Cancel registration?"}
      description="The record and all original participant details will remain in MongoDB."
      onClose={onClose}
      size="max-w-xl"
    >
      <form className="admin-modal-body" onSubmit={submit}>
        <div className="admin-warning-box">
          <AlertTriangle size={18} />
          <p>Cancellation changes the registration status. It does not permanently delete the record.</p>
        </div>
        <div className="admin-cancellation-list">
          {registrations.slice(0, 6).map(item => (
            <div key={item._id}>
              <span className="font-semibold text-slate-800">{item.teamName}</span>
              <span>{item.ticketId}</span>
            </div>
          ))}
          {registrations.length > 6 && <p>And {registrations.length - 6} more selected registrations.</p>}
        </div>
        <label className="admin-form-field mt-4">
          <span>Cancellation reason <i aria-hidden="true"> *</i></span>
          <textarea value={reason} onChange={event => { setReason(event.target.value); setError(""); }} maxLength={500} rows={3} placeholder="Briefly explain why this registration is being cancelled." />
          <small className="admin-form-hint">{reason.length}/500 characters</small>
          {error && <small className="admin-field-error">{error}</small>}
        </label>
        <footer className="admin-modal-footer">
          <button type="button" className="admin-button admin-button-soft" onClick={onClose} disabled={submitting}>Keep registration</button>
          <button type="submit" className="admin-button admin-button-danger" disabled={submitting}>
            {submitting ? <><LoaderCircle size={16} className="animate-spin" /> Cancelling...</> : "Confirm cancellation"}
          </button>
        </footer>
      </form>
    </ModalFrame>
  );
}

export function RestoreDialog({ registration, onClose, onConfirm, submitting }) {
  return (
    <ModalFrame
      title="Restore registration?"
      description="The latest cancellation will remain in the audit history."
      onClose={onClose}
      size="max-w-lg"
    >
      <div className="admin-modal-body">
        <div className="admin-restore-summary">
          <strong>{registration.teamName}</strong>
          <span>{registration.ticketId}</span>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-500">
          This will return the registration to active status. Previous cancellation details are preserved.
        </p>
        <footer className="admin-modal-footer">
          <button type="button" className="admin-button admin-button-soft" onClick={onClose} disabled={submitting}>Keep cancelled</button>
          <button type="button" className="admin-button admin-button-primary" onClick={onConfirm} disabled={submitting}>
            {submitting ? <><LoaderCircle size={16} className="animate-spin" /> Restoring...</> : "Restore registration"}
          </button>
        </footer>
      </div>
    </ModalFrame>
  );
}

export function ExportDialog({ onClose, onExport, exporting }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [includeCancelled, setIncludeCancelled] = useState(false);
  const [error, setError] = useState("");

  const submit = event => {
    event.preventDefault();
    if (from && to && from > to) {
      setError("From date must not be after to date.");
      return;
    }
    setError("");
    onExport({ from, to, includeCancelled });
  };

  return (
    <ModalFrame
      title="Export registrations"
      description="Download a formatted Excel workbook containing database records, not only the current page."
      onClose={onClose}
      size="max-w-xl"
    >
      <form className="admin-modal-body" onSubmit={submit}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="From date (IST)" name="exportFrom" type="date" value={from} onChange={event => setFrom(event.target.value)} required={false} />
          <Field label="To date (IST)" name="exportTo" type="date" value={to} onChange={event => setTo(event.target.value)} required={false} />
        </div>
        <p className="admin-form-hint mt-2">Leave both dates blank to export all matching records. Selected dates are inclusive.</p>
        <label className="admin-check-row mt-4">
          <input type="checkbox" checked={includeCancelled} onChange={event => setIncludeCancelled(event.target.checked)} />
          <span>Include cancelled registrations</span>
        </label>
        {error && <p className="admin-field-error mt-3">{error}</p>}
        <footer className="admin-modal-footer">
          <button type="button" className="admin-button admin-button-soft" onClick={onClose} disabled={exporting}>Close</button>
          <button type="submit" className="admin-button admin-button-primary" disabled={exporting}>
            {exporting ? <><LoaderCircle size={16} className="animate-spin" /> Preparing file...</> : "Export .xlsx"}
          </button>
        </footer>
      </form>
    </ModalFrame>
  );
}

function formatValue(value, key = "") {
  if (value === undefined || value === null || value === "") return "Not provided";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.length ? value.map(formatValue).join(", ") : "None";
  if (/(At|Date)$/.test(key) && !Number.isNaN(new Date(value).getTime())) {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(value));
  }
  if (typeof value === "object") {
    if (value instanceof Date) return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(value));
    return Object.entries(value)
      .filter(([key]) => !["_id", "__v"].includes(key))
      .map(([childKey, child]) => `${childKey.replace(/([A-Z])/g, " $1")}: ${formatValue(child, childKey)}`)
      .join(" · ");
  }
  return String(value);
}

function labelFor(key) {
  const memberField = key.match(/^member([2-6])(Name|Course|Year)$/);
  if (memberField) {
    return `Member ${memberField[1]} ${memberField[2] === "Name" ? "Full Name" : memberField[2]}`;
  }
  return key.replace(/([A-Z])/g, " $1").replace(/^./, char => char.toUpperCase());
}

export function RegistrationDetailsDialog({ registration, onClose, onVerify, onCancel, onRestore, updating }) {
  const entries = useMemo(() => Object.entries(registration || {}).filter(([key]) =>
    !["_id", "__v", "idempotencyKey", "slackNotificationAttemptedAt"].includes(key) &&
    !(key === "additionalMembers" && (registration.member5Name || registration.member6Name))
  ), [registration]);

  return (
    <ModalFrame
      title="Registration details"
      description={`${registration.teamName || "Participant team"} · ${registration.ticketId || ""}`}
      onClose={onClose}
      size="max-w-4xl"
    >
      <div className="admin-modal-body">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(([key, value]) => (
            <div key={key} className="admin-detail-cell">
              <span>{labelFor(key)}</span>
              <p>{formatValue(value, key)}</p>
            </div>
          ))}
        </div>
        <footer className="admin-modal-footer">
          {registration.registrationStatus === "cancelled" ? (
            <button type="button" className="admin-button admin-button-primary" onClick={onRestore} disabled={updating}>Restore registration</button>
          ) : (
            <>
              <button type="button" className="admin-button admin-button-soft" onClick={() => onVerify(registration.verificationStatus === "verified" ? "pending" : "verified")} disabled={updating}>
                {updating ? "Updating..." : registration.verificationStatus === "verified" ? "Mark pending" : "Mark verified"}
              </button>
              <button type="button" className="admin-button admin-button-danger" onClick={() => onCancel(registration)} disabled={updating}>Cancel registration</button>
            </>
          )}
          <button type="button" className="admin-button admin-button-soft" onClick={onClose}>Close</button>
        </footer>
      </div>
    </ModalFrame>
  );
}
