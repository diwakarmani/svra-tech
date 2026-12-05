'use client';

import { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { submitEnquiry, warmUpBackend, EnquiryError } from '@/lib/submitEnquiry';
import { SERVICE_NAMES } from '@/lib/siteInfo';

const API_URL =
  process.env.NEXT_PUBLIC_ENQUIRY_API_URL ||
  'https://svra-tms-native-latest.onrender.com/api/public/enquiry';
const ENTITY_CODE = process.env.NEXT_PUBLIC_ENTITY_CODE || 'TECH';

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_MS = 60 * 60 * 1000;
const LS_KEY = 'svra_tech_enquiry_ts';

const COUNTRY_CODES = [
  { code: '+1',   label: 'US/CA (+1)' },
  { code: '+91',  label: 'IN (+91)' },
  { code: '+44',  label: 'UK (+44)' },
  { code: '+61',  label: 'AU (+61)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+65',  label: 'SG (+65)' },
  { code: '+46',  label: 'SE (+46)' },
  { code: '+49',  label: 'DE (+49)' },
  { code: '+33',  label: 'FR (+33)' },
  { code: '+81',  label: 'JP (+81)' },
  { code: '+86',  label: 'CN (+86)' },
  { code: '+55',  label: 'BR (+55)' },
  { code: '+27',  label: 'ZA (+27)' },
  { code: '+234', label: 'NG (+234)' },
  { code: '+60',  label: 'MY (+60)' },
];

function getSubmissionTimestamps(): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function isRateLimited(): boolean {
  const now = Date.now();
  const recent = getSubmissionTimestamps().filter(ts => now - ts < RATE_LIMIT_MS);
  return recent.length >= RATE_LIMIT_MAX;
}

function recordSubmission() {
  const now = Date.now();
  const recent = getSubmissionTimestamps().filter(ts => now - ts < RATE_LIMIT_MS);
  recent.push(now);
  localStorage.setItem(LS_KEY, JSON.stringify(recent));
}

interface SubmitResult {
  ticketNumber: string;
  message: string;
}

const SUBJECT_MAX = 200; // backend limit

export type ContactFormMode = 'contact' | 'quote';

const COPY: Record<ContactFormMode, { lead: string; sub: string; message: string }> = {
  contact: {
    lead: 'Get in Touch with',
    sub: 'Tell us about your IT needs — we\u2019ll get back to you within one business day.',
    message: 'Tell us about your requirements or questions…',
  },
  quote: {
    lead: 'Get a Free Quote from',
    sub: 'Share a few project details and we\u2019ll send a tailored quote within one business day.',
    message: 'Describe your project — scope, timeline and any budget range…',
  },
};

const EMPTY_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  countryCode: '+1',
  phone: '',
  service: '',
  subject: '',
  description: '',
  _hp: '',
};

const ContactForm = ({ mode = 'contact' }: { mode?: ContactFormMode }) => {
  const isQuote = mode === 'quote';
  const copy = COPY[mode];
  const [formData, setFormData] = useState(EMPTY_FORM);

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [attemptNote, setAttemptNote] = useState('');

  // Wake the backend while the visitor fills in the form
  useEffect(() => { warmUpBackend(API_URL); }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData._hp) return;

    if (isRateLimited()) {
      setStatus('error');
      setErrorMsg('Too many enquiries submitted. Please wait an hour before trying again.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');
    setAttemptNote('');

    const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();

    // Tag the subject so the team can tell quotes and services apart, e.g. "[Quote – Web Development] New website"
    const buildSubject = () => {
      const tags = [isQuote ? 'Quote' : null, formData.service || null].filter(Boolean);
      const base = formData.subject.trim();
      return (tags.length ? `[${tags.join(' – ')}] ${base}` : base).slice(0, SUBJECT_MAX);
    };

    try {
      const payload = {
        name: fullName,
        email: formData.email.trim(),
        phone: `${formData.countryCode}${formData.phone.trim()}`,
        subject: buildSubject(),
        description: formData.description.trim(),
        entityCode: ENTITY_CODE,
      };

      const res = await submitEnquiry<{ data?: { ticketNumber?: string; message?: string } }>(
        API_URL,
        payload,
        n => setAttemptNote(`Server is waking up — retrying (attempt ${n} of 3)…`),
      );

      const data = res?.data;
      recordSubmission();
      setResult({ ticketNumber: data?.ticketNumber ?? '', message: data?.message ?? '' });
      setStatus('success');
      setFormData(prev => ({ ...EMPTY_FORM, email: prev.email }));
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(
        err instanceof EnquiryError
          ? err.message
          : 'Something went wrong. Please try again.',
      );
    }
  };

  return (
    <section className="relative py-20 md:py-28">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/about.png"
          alt="Contact Background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <motion.div
        className="max-w-3xl mx-auto px-4 text-center text-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <h1 className="flex flex-col items-center text-[1.6rem] sm:text-4xl md:text-5xl font-semibold leading-tight">
          <span>{copy.lead}</span>
          <span className="whitespace-nowrap" style={{ color: '#FFC90E' }}>
            SVRA Technologies Pvt. Ltd.
          </span>
        </h1>
        <p className="text-lg mt-4 mb-12 text-white/90 max-w-xl mx-auto">{copy.sub}</p>

        <AnimatePresence mode="wait">
          {status === 'success' && result ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="relative bg-white/95 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl text-gray-900 text-left"
            >
              <button
                onClick={() => { setStatus('idle'); setResult(null); }}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition"
                aria-label="Close"
              >
                <X size={18} className="text-gray-500" />
              </button>

              <div className="flex items-start gap-4 mb-6">
                <CheckCircle className="text-green-600 shrink-0 mt-0.5" size={32} />
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-1">
                    {isQuote ? 'Quote Request Received!' : 'Enquiry Submitted!'}
                  </h2>
                  <p className="text-gray-600">
                    Thank you for reaching out. Your enquiry has been received and a support
                    ticket has been created to track it.
                  </p>
                </div>
              </div>

              {result.ticketNumber && (
                <div className="bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 mb-5">
                  <p className="text-sm text-gray-500 mb-1">Your ticket reference</p>
                  <p className="text-lg font-mono font-semibold text-gray-900">
                    {result.ticketNumber}
                  </p>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-4 mb-6 text-sm text-blue-700">
                <strong>What happens next?</strong> Our team will review your enquiry and
                respond to <strong>{formData.email || 'your email'}</strong> within one business
                day.
              </div>

              <button
                onClick={() => { setStatus('idle'); setResult(null); }}
                className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition"
              >
                {isQuote ? 'Request Another Quote' : 'Submit Another Enquiry'}
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white/95 backdrop-blur-md p-8 md:p-10 rounded-3xl text-left space-y-5 shadow-xl text-gray-900"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="_hp"
                value={formData._hp}
                onChange={handleChange}
                autoComplete="off"
                tabIndex={-1}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
              />

              {/* First / Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Alex"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Williams"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex.williams@company.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number *</label>
                <div className="flex gap-2">
                  <select
                    name="countryCode"
                    required
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="px-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white text-gray-900 text-sm"
                  >
                    {COUNTRY_CODES.map(c => (
                      <option key={c.code} value={c.code}>{c.label}</option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(415) 555-0132"
                    className="flex-1 min-w-0 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Service {isQuote ? '*' : <span className="text-gray-400 font-normal">(optional)</span>}
                </label>
                <select
                  name="service"
                  required={isQuote}
                  value={formData.service}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white ${
                    formData.service ? 'text-gray-900' : 'text-gray-400'
                  }`}
                >
                  <option value="">Select a service</option>
                  {[...SERVICE_NAMES, 'Other'].map(name => (
                    <option key={name} value={name} className="text-gray-900">{name}</option>
                  ))}
                </select>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium mb-2">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  required
                  maxLength={160}
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={isQuote ? 'e.g. New company website, iOS & Android app…' : 'e.g. Website redesign, App support, IT help…'}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium mb-2">Message *</label>
                <textarea
                  name="description"
                  rows={5}
                  required
                  value={formData.description}
                  onChange={handleChange}
                  placeholder={copy.message}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none"
                />
              </div>

              {status === 'loading' && (
                <p className="text-sm text-gray-600">
                  {attemptNote || 'Sending your enquiry… the first request can take up to a minute while our server wakes up.'}
                </p>
              )}

              {status === 'error' && (
                <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 text-black px-10 py-3 rounded-full font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed hover:opacity-90"
                style={{ backgroundColor: '#FFC90E' }}
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> {attemptNote ? 'Retrying…' : 'Submitting…'}
                  </>
                ) : (
                  'Submit'
                )}
              </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default ContactForm;
