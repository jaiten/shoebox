/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, type ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle2, Loader2, Lock } from 'lucide-react';
import type { InquiryResponse } from '../types';
import { trackEvent } from '../analytics';

export type LendingRequestType = 'borrow' | 'project';

interface LendingApplicationProps {
  /** Set when the visitor arrives from one of the Private Lending calls to action. */
  requestType: LendingRequestType | null;
  onClearRequestType: () => void;
}

const PROPERTY_TYPES = [
  'Land / development site',
  'Single-family residential',
  'Townhouse / condo development',
  'Multi-family / rental',
  'Commercial / industrial',
  'Other',
];

const POSITIONS = [
  'First mortgage',
  'Second mortgage',
  'Either — open to both',
  'Other security',
  'Not sure yet',
];

const TERMS = ['1–3 months', '3–6 months', '6–9 months', '9–12 months', 'Not sure yet'];

interface FormState {
  requestType: LendingRequestType;
  name: string;
  company: string;
  email: string;
  phone: string;
  loanAmount: string;
  propertyValue: string;
  existingDebt: string;
  location: string;
  propertyType: string;
  position: string;
  term: string;
  exitStrategy: string;
  details: string;
}

const EMPTY_FORM: FormState = {
  requestType: 'borrow',
  name: '',
  company: '',
  email: '',
  phone: '',
  loanAmount: '',
  propertyValue: '',
  existingDebt: '',
  location: '',
  propertyType: PROPERTY_TYPES[0],
  position: POSITIONS[0],
  term: TERMS[1],
  exitStrategy: '',
  details: '',
};

/** Digits only, grouped in thousands, so amounts arrive in a readable form. */
function formatAmount(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 12);
  if (!digits) return '';
  return Number(digits).toLocaleString('en-CA');
}

const fieldClass =
  'w-full rounded-xl border border-[#1a3929]/15 bg-white px-3.5 py-3 font-sans text-[13px] leading-5 text-[#1a3929] placeholder:text-neutral-400 transition-colors duration-150 outline-none hover:border-[#1a3929]/30 focus:border-[#1a3929]/40 focus:ring-4 focus:ring-[#1a3929]/5 disabled:cursor-not-allowed disabled:opacity-50';

const labelClass =
  'font-sans text-[10px] font-bold uppercase tracking-wider mb-2 block text-[#1a3929]/80';

export default function LendingApplication({
  requestType,
  onClearRequestType,
}: LendingApplicationProps) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (requestType) setForm((prev) => ({ ...prev, requestType }));
  }, [requestType]);

  const isProject = form.requestType === 'project';

  const update = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const updateAmount = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: formatAmount(value) }));
  };

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.location || !form.details) {
      setError(
        'Please complete the required fields — your name, email, the property or project location, and the details of your request.',
      );
      return;
    }

    setLoading(true);
    setError(null);

    const details: Record<string, string> = {
      'Request type': isProject
        ? 'Private funding for a project'
        : 'Short-term loan (borrower)',
      'Loan amount requested': form.loanAmount ? `CAD $${form.loanAmount}` : '—',
      'Property / project location': form.location,
      'Property type': form.propertyType,
      'Security offered': form.position,
      'Term required': form.term,
      'Estimated property value': form.propertyValue ? `CAD $${form.propertyValue}` : '—',
      'Existing debt on property': form.existingDebt ? `CAD $${form.existingDebt}` : '—',
      'Exit strategy': form.exitStrategy || '—',
      Phone: form.phone || '—',
    };

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          email: form.email,
          opportunityType: 'Private Lending',
          message: form.details,
          details,
        }),
      });
      const result = (await response.json().catch(() => null)) as InquiryResponse | null;
      if (!result) {
        throw new Error('The application service is currently offline. Please retry momentarily.');
      }
      if (!result.success) {
        throw new Error(result.message || 'Your application could not be submitted.');
      }
      trackEvent('generate_lead', {
        opportunity_type: 'Private Lending',
        request_type: form.requestType,
      });
      setSuccess(
        result.message ||
          'Application received. Our team will review it and follow up directly.',
      );
    } catch (err: any) {
      setError(err?.message || 'Your application could not be submitted. Please retry momentarily.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm({ ...EMPTY_FORM, requestType: form.requestType });
    setSuccess(null);
    setError(null);
    onClearRequestType();
  };

  return (
    <section
      className="bg-[#f2f0e9] py-20 md:py-28 border-b border-[#1a3929]/8"
      id="apply"
      aria-labelledby="apply-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-6 h-[1.5px] bg-[#c4a25a]" />
              <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#1a3929]">
                Lending Application
              </span>
            </div>
            <h2
              id="apply-heading"
              className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-normal tracking-tight text-[#1a3929] mb-6 leading-[1.15]"
            >
              Tell Us About the Deal.
            </h2>
            <p className="font-serif text-neutral-700 text-sm md:text-base leading-relaxed mb-8">
              The more you can share up front, the faster we can come back with real numbers. If you
              do not have every figure yet, send what you have — we would rather start the
              conversation than wait for a perfect package.
            </p>

            <div className="space-y-4 border-t border-[#1a3929]/10 pt-6">
              {[
                ['Rate', '10–15% per annum, plus fees'],
                ['Term', '1 to 12 months'],
                ['Security', 'First and second mortgages'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a3929]/70">
                    {label}
                  </span>
                  <span className="font-serif text-sm text-right text-neutral-700">{value}</span>
                </div>
              ))}
            </div>

            <p className="mt-8 flex items-start gap-2.5 font-sans text-[11px] leading-[1.7] text-neutral-600">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c4a25a]" aria-hidden="true" />
              Your details are sent directly to our team and are not shared with third parties.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form
                  key="lending-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="relative rounded-2xl border border-[#1a3929]/10 bg-white p-5 sm:p-7 md:p-10 shadow-sm space-y-8"
                >
                  <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[#1a3929] via-[#c4a25a] to-[#1a3929]" />

                  <fieldset>
                    <legend className={labelClass}>What do you need?</legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {([
                        ['borrow', 'A short-term loan', 'Secured against property I own or am buying'],
                        ['project', 'Private funding for a project', 'I am raising capital for a development'],
                      ] as const).map(([value, title, hint]) => (
                        <label
                          key={value}
                          className={`cursor-pointer rounded-xl border p-4 transition-colors duration-150 ${
                            form.requestType === value
                              ? 'border-[#1a3929] bg-[#1a3929]/[0.04] ring-4 ring-[#1a3929]/5'
                              : 'border-[#1a3929]/15 hover:border-[#1a3929]/30'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="radio"
                              name="requestType"
                              value={value}
                              checked={form.requestType === value}
                              onChange={update}
                              disabled={loading}
                              className="mt-1 h-4 w-4 shrink-0 accent-[#1a3929]"
                            />
                            <span>
                              <span className="block font-sans text-[13px] font-semibold text-[#1a3929]">
                                {title}
                              </span>
                              <span className="mt-1 block font-sans text-[11px] leading-[1.6] text-neutral-500">
                                {hint}
                              </span>
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                      <p className="font-serif text-xs leading-relaxed">{error}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label className={labelClass} htmlFor="lend-name">
                        Full Name <span className="font-normal">*</span>
                      </label>
                      <input
                        id="lend-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={update}
                        placeholder="John Doe"
                        className={fieldClass}
                        required
                        disabled={loading}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="lend-company">
                        Company
                      </label>
                      <input
                        id="lend-company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={update}
                        placeholder="Your Company Inc."
                        className={fieldClass}
                        disabled={loading}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="lend-email">
                        Email Address <span className="font-normal">*</span>
                      </label>
                      <input
                        id="lend-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={update}
                        placeholder="johndoe@email.com"
                        className={fieldClass}
                        required
                        disabled={loading}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="lend-phone">
                        Phone
                      </label>
                      <input
                        id="lend-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={update}
                        placeholder="(604) 555-0100"
                        className={fieldClass}
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <div className="border-t border-[#1a3929]/10 pt-7">
                    <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#1a3929] mb-5">
                      {isProject ? 'The Project' : 'The Loan'}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      <div>
                        <label className={labelClass} htmlFor="lend-amount">
                          {isProject ? 'Capital Sought (CAD)' : 'Loan Amount Requested (CAD)'}
                        </label>
                        <div className="relative">
                          <span
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-sans text-[13px] text-neutral-400"
                            aria-hidden="true"
                          >
                            $
                          </span>
                          <input
                            id="lend-amount"
                            name="loanAmount"
                            type="text"
                            inputMode="numeric"
                            value={form.loanAmount}
                            onChange={updateAmount}
                            placeholder="750,000"
                            className={`${fieldClass} pl-7`}
                            disabled={loading}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="lend-location">
                          Property / Project Location <span className="font-normal">*</span>
                        </label>
                        <input
                          id="lend-location"
                          name="location"
                          type="text"
                          value={form.location}
                          onChange={update}
                          placeholder="Surrey, BC"
                          className={fieldClass}
                          required
                          disabled={loading}
                        />
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="lend-property-type">
                          Property Type
                        </label>
                        <select
                          id="lend-property-type"
                          name="propertyType"
                          value={form.propertyType}
                          onChange={update}
                          className={fieldClass}
                          disabled={loading}
                        >
                          {PROPERTY_TYPES.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="lend-position">
                          Security Offered
                        </label>
                        <select
                          id="lend-position"
                          name="position"
                          value={form.position}
                          onChange={update}
                          className={fieldClass}
                          disabled={loading}
                        >
                          {POSITIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="lend-term">
                          Term Required
                        </label>
                        <select
                          id="lend-term"
                          name="term"
                          value={form.term}
                          onChange={update}
                          className={fieldClass}
                          disabled={loading}
                        >
                          {TERMS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="lend-value">
                          Estimated Property Value (CAD)
                        </label>
                        <div className="relative">
                          <span
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-sans text-[13px] text-neutral-400"
                            aria-hidden="true"
                          >
                            $
                          </span>
                          <input
                            id="lend-value"
                            name="propertyValue"
                            type="text"
                            inputMode="numeric"
                            value={form.propertyValue}
                            onChange={updateAmount}
                            placeholder="2,400,000"
                            className={`${fieldClass} pl-7`}
                            disabled={loading}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="lend-debt">
                          Existing Debt on the Property (CAD)
                        </label>
                        <div className="relative">
                          <span
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-sans text-[13px] text-neutral-400"
                            aria-hidden="true"
                          >
                            $
                          </span>
                          <input
                            id="lend-debt"
                            name="existingDebt"
                            type="text"
                            inputMode="numeric"
                            value={form.existingDebt}
                            onChange={updateAmount}
                            placeholder="0"
                            className={`${fieldClass} pl-7`}
                            disabled={loading}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="lend-exit">
                          Exit Strategy
                        </label>
                        <input
                          id="lend-exit"
                          name="exitStrategy"
                          type="text"
                          value={form.exitStrategy}
                          onChange={update}
                          placeholder="Refinance on completion, Q3"
                          className={fieldClass}
                          disabled={loading}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="lend-details">
                      Details of Your Request <span className="font-normal">*</span>
                    </label>
                    <textarea
                      id="lend-details"
                      name="details"
                      value={form.details}
                      onChange={update}
                      rows={5}
                      placeholder={
                        isProject
                          ? 'Tell us about the project, the stage it is at, what the capital is for, and the timeline…'
                          : 'Tell us about the property, what the funds are for, your timeline, and how the loan will be repaid…'
                      }
                      className={`${fieldClass} resize-none`}
                      required
                      disabled={loading}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-full relative overflow-hidden w-full bg-[#1a3929] py-5 font-sans text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-neutral-400 cursor-pointer group flex items-center justify-center"
                  >
                    <span className="relative z-10 flex items-center gap-2 group-hover:text-[#1a3929] transition-colors duration-300">
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Submitting Application…
                        </>
                      ) : (
                        'Submit Application'
                      )}
                    </span>
                    {!loading && (
                      <span className="absolute inset-0 bg-[#c4a25a] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    )}
                  </button>

                  <p className="font-serif text-[11px] italic leading-relaxed text-neutral-500">
                    Submitting this form is an enquiry only. It does not create a loan application,
                    commitment, or agreement to lend, and all terms remain subject to underwriting
                    and written agreement.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="lending-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative overflow-hidden rounded-2xl border border-[#c4a25a]/20 bg-[#1a3929] p-5 sm:p-7 md:p-12 text-white shadow-xl space-y-8"
                >
                  <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r from-[#c4a25a] via-[#d4b472] to-[#c4a25a]" />
                  <div className="space-y-4 border-b border-white/15 pb-6">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-6 w-6 shrink-0 text-[#c4a25a]" aria-hidden="true" />
                      <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-[#c4a25a]">
                        Application Received
                      </span>
                    </div>
                    <p className="font-serif text-sm md:text-base leading-relaxed text-white/90">
                      {success}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-wider text-white/80">
                      We will review the details and come back to you directly.
                    </span>
                    <button
                      onClick={handleReset}
                      className="rounded-full border border-[#c4a25a]/50 px-6 py-3 font-sans text-[10px] font-bold uppercase tracking-widest text-[#c4a25a] transition-all hover:border-[#c4a25a] hover:bg-[#c4a25a]/10 cursor-pointer"
                    >
                      Submit Another
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
