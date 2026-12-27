import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { COMPANY_CONTACT } from '../data/company';

interface QuoteModalProps {
  open: boolean;
  scope: string;
  defaultCompany?: string;
  defaultEmail?: string;
  showNotes?: boolean;
  onClose: () => void;
}

export function QuoteModal({
  open,
  scope,
  defaultCompany = '',
  defaultEmail = '',
  showNotes = true,
  onClose,
}: QuoteModalProps) {
  const [company, setCompany] = useState(defaultCompany);
  const [email, setEmail] = useState(defaultEmail);
  const [notes, setNotes] = useState('');
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setCompany(defaultCompany);
      setEmail(defaultEmail);
      setNotes('');
      setSubmittedHref(null);
    }
  }, [open, scope, defaultCompany, defaultEmail]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Aspirin Healthcare Quotation Request: ${scope}`);
    const body = encodeURIComponent(
      `Company / Ministry: ${company}\nBusiness Email: ${email}\nEnquiry Scope: ${scope}${
        notes.trim() ? `\nBatch Volume / Target Country: ${notes.trim()}` : ''
      }`
    );
    setSubmittedHref(`${COMPANY_CONTACT.mailtoPrimary}?subject=${subject}&body=${body}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-midnight-navy/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-light-surface-container-lowest text-light-on-surface border border-light-on-surface/10 p-6 sm:p-8 shadow-[0_8px_24px_rgba(11,28,48,0.12)] flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-medium text-light-secondary">
              B2B enquiry desk · info@ and export@
            </span>
            <h3 id="quote-modal-title" className="font-headline font-medium text-xl text-light-on-surface mt-1">
              Request a quote
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="w-9 h-9 rounded-lg border border-light-on-surface/10 flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="q-scope" className="block text-xs font-medium text-light-on-surface-variant mb-1.5">
              Enquiry scope or product
            </label>
            <input
              id="q-scope"
              type="text"
              readOnly
              value={scope}
              className="w-full rounded-lg border border-light-on-surface/10 bg-light-surface px-3 py-2 text-sm font-mono text-light-primary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="q-company" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                Company / Ministry *
              </label>
              <input
                id="q-company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. MedSupply West Africa"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
            </div>
            <div>
              <label htmlFor="q-email" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                Business Email *
              </label>
              <input
                id="q-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="procurement@company.com"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
            </div>
          </div>

          {showNotes && (
            <div>
              <label htmlFor="q-notes" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                Batch Volume / Target Country
              </label>
              <textarea
                id="q-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. 50,000 packs, Senegal + Gambia CTD dossier..."
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded bg-cta-amber text-on-cta-amber text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
          >
            Submit B2B Enquiry
          </button>
        </form>

        {submittedHref && (
          <div className="p-3.5 rounded bg-light-secondary-container text-light-on-secondary-container text-xs font-medium leading-relaxed">
            Thank you. Your quotation request is ready to send to{' '}
            <strong>info@aspirinhealthcare.com</strong> &amp;{' '}
            <strong>export@aspirinhealthcare.com</strong>.{' '}
            <a href={submittedHref} className="underline font-semibold ml-1">
              Open in Email Client
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
