import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export function RfqModal() {
  const { rfqModalDraft, closeRfqModal } = usePlatform();
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [targetDeliveryLocation, setTargetDeliveryLocation] = useState('');
  const [technicalNotes, setTechnicalNotes] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<{
    id: string;
    persistenceMode: string;
  } | null>(null);

  useEffect(() => {
    if (rfqModalDraft) {
      setErrorMsg('');
      setSubmittedRef(null);
      setQuantity(1);
    }
  }, [rfqModalDraft]);

  if (!rfqModalDraft) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          companyName,
          email,
          phone,
          productId: rfqModalDraft?.productId,
          productName: rfqModalDraft?.productName,
          productSku: rfqModalDraft?.productSku,
          quantity,
          targetDeliveryLocation,
          technicalNotes,
          website_url: websiteUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to submit quotation request.');
      } else {
        setSubmittedRef({
          id: data.record?.id || 'RFQ-RECEIVED',
          persistenceMode: data.persistenceMode || 'in-memory-prototype',
        });
        setFullName('');
        setCompanyName('');
        setEmail('');
        setPhone('');
        setTargetDeliveryLocation('');
        setTechnicalNotes('');
      }
    } catch {
      setErrorMsg('Network error submitting quotation request. Please verify connection.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#092D5E]/40 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rfq-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-xl shadow-xl overflow-hidden my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#EAF4FB]/50">
          <div>
            <h2 id="rfq-modal-title" className="text-lg font-bold text-[#092D5E]">
              Request for Quotation (RFQ)
            </h2>
            <p className="text-xs text-[#53677D] mt-0.5">
              {rfqModalDraft.productName} · <span className="font-mono">{rfqModalDraft.productSku}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={closeRfqModal}
            aria-label="Close quotation form"
            className="p-2 rounded-lg text-[#53677D] hover:text-[#092D5E] hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedRef ? (
            <div className="py-4 space-y-4">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-[#EAF4FB] border border-[#20A9E8]/30">
                <CheckCircle2 className="w-5 h-5 text-[#20A9E8] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#092D5E]">
                    Quotation Request Recorded
                  </h3>
                  <p className="text-sm text-[#53677D] mt-1">
                    Reference ID: <span className="font-mono text-[#092D5E]">{submittedRef.id.slice(0, 8).toUpperCase()}</span>.
                    Our engineering sales desk reviews equipment sizing and commercial availability for B2B procurement.
                  </p>
                  {submittedRef.persistenceMode === 'in-memory-prototype' && (
                    <p className="text-xs text-[#53677D] mt-2 border-t border-slate-200 pt-2">
                      Prototype Mode Notice: Stored in active server memory for demonstration. Configure Supabase PostgreSQL credentials in environment settings for permanent database persistence.
                    </p>
                  )}
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={closeRfqModal}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#092D5E] hover:bg-[#151B4A] rounded-lg transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot field */}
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
                <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Budi Santoso"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1">
                    Company / Plant Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Company or EPC entity"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1">
                    Work Email *
                  </label>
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
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+62 ..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#092D5E] mb-1">
                    Target Delivery Site / City
                  </label>
                  <input
                    type="text"
                    value={targetDeliveryLocation}
                    onChange={(e) => setTargetDeliveryLocation(e.target.value)}
                    placeholder="e.g. Cilegon, Balikpapan, Surabaya"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#092D5E] mb-1">
                  Technical Operating Parameters / Notes
                </label>
                <textarea
                  rows={3}
                  value={technicalNotes}
                  onChange={(e) => setTechnicalNotes(e.target.value)}
                  placeholder="Fluid medium, operating pressure/temperature, shaft size, or hazardous-area requirement..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#20A9E8]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={closeRfqModal}
                  className="px-4 py-2.5 text-sm font-medium text-[#53677D] hover:text-[#092D5E] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#20A9E8] hover:bg-[#092D5E] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
                >
                  {submitting ? 'Submitting RFQ...' : 'Submit Quotation Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
