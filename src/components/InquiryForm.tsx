import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

interface InquiryFormProps {
  defaultType?: 'general' | 'consultation' | 'technical' | 'partnership';
  defaultSubject?: string;
}

export function InquiryForm({
  defaultType = 'general',
  defaultSubject = '',
}: InquiryFormProps) {
  const { industries } = usePlatform();
  const [inquiryType, setInquiryType] = useState<'general' | 'consultation' | 'technical' | 'partnership'>(
    defaultType,
  );
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successInfo, setSuccessInfo] = useState<{
    id: string;
    persistenceMode: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryType,
          fullName,
          companyName,
          jobTitle,
          email,
          phone,
          industry,
          subject,
          message,
          website_url: websiteUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Please verify all required fields.');
      } else {
        setSuccessInfo({
          id: data.record?.id || 'INQ-OK',
          persistenceMode: data.persistenceMode || 'in-memory-prototype',
        });
        setFullName('');
        setCompanyName('');
        setJobTitle('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setErrorMsg('Unable to reach server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (successInfo) {
    return (
      <div className="p-6 rounded-xl border border-[#20A9E8]/30 bg-[#EAF4FB]/70 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#20A9E8] shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-bold text-[#092D5E]">Inquiry Submitted</h3>
            <p className="text-sm text-[#53677D] mt-1">
              Tracking Reference: <span className="font-mono text-[#092D5E]">{successInfo.id.slice(0, 8).toUpperCase()}</span>.
              Thank you for contacting VALNUSA. Our engineering and business team will review your requirements.
            </p>
            {successInfo.persistenceMode === 'in-memory-prototype' && (
              <p className="text-xs text-[#53677D] mt-3 pt-2 border-t border-slate-200">
                Prototype Mode Notice: Inquiry stored in temporary server memory. Connect Supabase PostgreSQL in environment variables for permanent production storage.
              </p>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSuccessInfo(null)}
          className="px-4 py-2 text-xs font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] rounded-lg transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="website_url"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold text-[#092D5E] mb-2">
          Inquiry Category *
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: 'general', label: 'General Contact' },
            { id: 'consultation', label: 'Consultation' },
            { id: 'technical', label: 'Technical Inquiry' },
            { id: 'partnership', label: 'Partnership' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() =>
                setInquiryType(opt.id as 'general' | 'consultation' | 'technical' | 'partnership')
              }
              className={`px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                inquiryType === opt.id
                  ? 'bg-[#092D5E] text-white border-[#092D5E]'
                  : 'bg-white text-[#53677D] border-slate-200 hover:border-[#20A9E8]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">Full Name *</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">Company / Plant Name *</label>
          <input
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company or organization"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">Role / Job Title</label>
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g. Maintenance Manager, Reliability Engineer"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">Industry Sector</label>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#20A9E8]"
          >
            <option value="">Select industry sector</option>
            {industries.map((ind) => (
              <option key={ind.id} value={ind.name}>
                {ind.name}
              </option>
            ))}
            <option value="Other Industrial Sector">Other Industrial Sector</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">Corporate Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.co.id"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">Phone / WhatsApp</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+62 ..."
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">Subject *</label>
        <input
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Brief summary of maintenance, reliability, or equipment need"
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#092D5E] mb-1.5">Technical Requirements / Message *</label>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your plant assets, operating environment, project timeline, or technical inquiry..."
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#20A9E8] disabled:opacity-60 rounded-lg transition-colors"
      >
        {submitting ? 'Sending Inquiry...' : 'Submit Business Inquiry'}
      </button>
    </form>
  );
}
