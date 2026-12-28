import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_CONTACT, REGIONAL_DESKS } from '../data/company';

interface ContactPageProps {
  onOpenQuote: (scope: string) => void;
}

const REGION_OPTIONS = [
  'Africa (West, East, Central & Southern)',
  'South East Asia & Pacific (ASEAN & PNG)',
  'LATAM Markets (Mexico, Colombia, Bolivia, Peru, etc.)',
  'Central America & Caribbean (Dominican Rep., Jamaica, etc.)',
  'CIS & Central Asia (Tajikistan, Uzbekistan, Kazakhstan, etc.)',
];

const ENQUIRY_TYPES = [
  'Private Label / Contract Manufacturing',
  'Direct Export Quotation (FOB / CIF)',
  'CTD Dossier & Free MOH Samples',
  'GMP Certificates & Audit Request',
];

export function ContactPage({ onOpenQuote }: ContactPageProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState(REGION_OPTIONS[0]);
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Aspirin Healthcare Export Desk — ${enquiryType} (${region})`
    );
    const body = encodeURIComponent(
      `Full Name: ${name}\nCompany / Ministry: ${company}\nBusiness Email: ${email}\nTarget Export Region: ${region}\nEnquiry Type: ${enquiryType}\n\nMessage / Molecule List:\n${message}`
    );
    setSubmittedHref(`${COMPANY_CONTACT.mailtoPrimary}?subject=${subject}&body=${body}`);
  };

  return (
    <div className="bg-midnight-navy text-dark-on-surface">
      {/* HERO */}
      <section className="bg-midnight-navy text-dark-on-surface border-b border-dark-on-surface/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <span className="text-xs font-medium text-dark-secondary">
              Global export desk · B2B &amp; ministry inquiries
            </span>
            <h1 className="font-display font-medium text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-dark-on-surface">
              Start your private label or export order
            </h1>
            <p className="text-sm sm:text-base leading-6 text-dark-on-surface-variant max-w-[60ch]">
              Connect directly with our international regulatory, pricing, and dispatch desk at{' '}
              <a
                href={`mailto:${COMPANY_CONTACT.emails[0]}`}
                className="text-dark-on-surface underline underline-offset-4 hover:text-dark-secondary transition-colors"
              >
                {COMPANY_CONTACT.emails[0]}
              </a>{' '}
              and{' '}
              <a
                href={`mailto:${COMPANY_CONTACT.emails[1]}`}
                className="text-dark-on-surface underline underline-offset-4 hover:text-dark-secondary transition-colors"
              >
                {COMPANY_CONTACT.emails[1]}
              </a>{' '}
              for FOB/CIF quotations, CTD dossier packs, and tender supply.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="flex items-center gap-3 text-sm">
              <Clock className="w-4 h-4 text-dark-secondary shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div className="flex flex-col">
                <span className="text-xs font-medium text-dark-on-surface">24-hour B2B response</span>
                <span className="text-xs text-dark-on-surface-variant tabular-nums">
                  Mon–Sat · 09:30–18:30 IST
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 DIRECT CHANNELS */}
      <section className="bg-clinical-white text-light-on-surface py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-light-on-surface/10">
          <div className="md:pr-8 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-light-secondary">
              <MapPin className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Headquarter address</span>
            </div>
            <p className="text-sm text-light-on-surface leading-6">{COMPANY_CONTACT.address}</p>
          </div>

          <div className="md:px-8 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-light-secondary">
              <Phone className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              <span>WhatsApp &amp; direct tel</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {COMPANY_CONTACT.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-light-on-surface hover:text-light-secondary transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-light-on-surface-variant shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:pl-8 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-light-secondary">
              <Mail className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Official email desks</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {COMPANY_CONTACT.emails.map((addr) => (
                <a
                  key={addr}
                  href={`mailto:${addr}`}
                  className="text-sm font-medium text-light-on-surface hover:text-light-primary hover:underline break-all"
                >
                  {addr}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* B2B ENQUIRY FORM + REGIONAL DESKS */}
      <section
        id="contact-form-section"
        className="bg-midnight-navy text-dark-on-surface py-16 lg:py-24 border-t border-dark-on-surface/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 rounded-2xl bg-dark-surface-container-low border border-dark-on-surface/10 p-6 sm:p-8 flex flex-col gap-6">
            <div>
              <span className="text-xs font-medium text-dark-secondary">
                Direct RFQ &amp; dossier desk
              </span>
              <h2 className="font-headline font-medium text-2xl text-dark-on-surface mt-1">
                Send your export requirement
              </h2>
              <p className="text-sm text-dark-on-surface-variant mt-1.5 leading-6">
                Share target molecules, pack quantities, and destination market to receive a
                FOB/CIF quotation and regulatory roadmap.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-dark-on-surface-variant mb-1.5"
                  >
                    Full name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. Amadou Diallo"
                    className="w-full h-10 rounded-lg border border-dark-on-surface/15 bg-midnight-navy px-3.5 text-sm text-dark-on-surface placeholder:text-dark-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-clinical-teal"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-medium text-dark-on-surface-variant mb-1.5"
                  >
                    Company / ministry *
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="MedLink Pharma Imports"
                    className="w-full h-10 rounded-lg border border-dark-on-surface/15 bg-midnight-navy px-3.5 text-sm text-dark-on-surface placeholder:text-dark-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-clinical-teal"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-dark-on-surface-variant mb-1.5"
                  >
                    Business email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="procurement@company.com"
                    className="w-full h-10 rounded-lg border border-dark-on-surface/15 bg-midnight-navy px-3.5 text-sm text-dark-on-surface placeholder:text-dark-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-clinical-teal"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-region"
                    className="block text-xs font-medium text-dark-on-surface-variant mb-1.5"
                  >
                    Target export region
                  </label>
                  <select
                    id="contact-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full h-10 rounded-lg border border-dark-on-surface/15 bg-midnight-navy px-3.5 text-sm text-dark-on-surface focus:outline-none focus:ring-2 focus:ring-clinical-teal"
                  >
                    {REGION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-midnight-navy">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-medium text-dark-on-surface-variant mb-1.5"
                >
                  Enquiry type
                </label>
                <select
                  id="contact-type"
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full h-10 rounded-lg border border-dark-on-surface/15 bg-midnight-navy px-3.5 text-sm text-dark-on-surface focus:outline-none focus:ring-2 focus:ring-clinical-teal"
                >
                  {ENQUIRY_TYPES.map((opt) => (
                    <option key={opt} value={opt} className="bg-midnight-navy">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-dark-on-surface-variant mb-1.5"
                >
                  Molecule &amp; pack requirements *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="List target molecules, pack sizes, estimated volume, and dossier language (EN / FR / ES / PT / RU)"
                  className="w-full rounded-lg border border-dark-on-surface/15 bg-midnight-navy px-3.5 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-clinical-teal"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-6 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-[filter,transform] duration-150 cursor-pointer"
              >
                <Send className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Submit export enquiry</span>
              </button>
            </form>

            {submittedHref && (
              <div className="rounded-lg bg-dark-secondary-container/30 border border-clinical-teal/60 p-4 flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-dark-secondary shrink-0 mt-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm text-dark-on-surface leading-6">
                  Your enquiry has been prepared for{' '}
                  <strong>info@aspirinhealthcare.com</strong> and{' '}
                  <strong>export@aspirinhealthcare.com</strong>.{' '}
                  <a
                    href={submittedHref}
                    className="underline font-medium text-dark-secondary ml-1"
                  >
                    Open in email client
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl bg-dark-surface-container-low border border-dark-on-surface/10 p-6 sm:p-7 flex flex-col gap-5">
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-dark-secondary shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <h2 className="font-headline font-medium text-lg text-dark-on-surface">
                  Regional regulatory desks
                </h2>
              </div>
              <p className="text-sm text-dark-on-surface-variant leading-6">
                Dedicated country managers fluent in local Ministry of Health filing formats,
                bilingual SmPC artwork, and port-specific clearance paperwork.
              </p>

              <div className="divide-y divide-dark-on-surface/10 border-t border-dark-on-surface/10">
                {REGIONAL_DESKS.map((desk) => (
                  <div key={desk.region} className="py-4 flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-dark-secondary">{desk.region}</span>
                    <p className="text-sm text-dark-on-surface leading-6">{desk.markets}</p>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(`Regional Desk Inquiry — ${desk.region}`)}
                      className="self-start mt-1 inline-flex items-center gap-1 text-xs font-medium text-dark-on-surface-variant hover:text-dark-on-surface transition-colors cursor-pointer"
                    >
                      <span>Contact {desk.region} desk</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-dark-surface-container-low border border-dark-on-surface/10 p-6 flex flex-col gap-3">
              <span className="text-xs font-medium text-dark-secondary">Urgent tender support</span>
              <h3 className="font-headline font-medium text-lg text-dark-on-surface">
                Need same-day proforma or dossier confirmation?
              </h3>
              <p className="text-sm text-dark-on-surface-variant leading-6">
                Message our export desk directly on WhatsApp with your tender molecule list for
                priority pricing turnaround.
              </p>
              <a
                href={COMPANY_CONTACT.phones[1].wa}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start mt-1 inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-clinical-teal text-on-clinical-teal text-sm font-medium hover:brightness-95 transition-[filter]"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>WhatsApp export desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
