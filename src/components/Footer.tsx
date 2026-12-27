import { FileText, Mail, MessageCircle } from 'lucide-react';
import { COMPANY_CONTACT } from '../data/company';
import { RouteId } from '../types';

interface FooterProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  onOpenQuote: (scope: string) => void;
}

export function Footer({ activeRoute, onNavigate, onOpenQuote }: FooterProps) {
  const quickLinks: { id: RouteId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'catalog', label: 'Product List' },
    { id: 'explorer', label: '3D Packaging Studio' },
    { id: 'quality', label: 'Quality & GMP' },
    { id: 'dashboard', label: 'Client Portal' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const isContact = activeRoute === 'contact';

  return (
    <>
      <footer className="bg-dark-surface-container-lowest text-dark-on-surface-variant border-t border-dark-on-surface/10 pt-12 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-dark-on-surface/10">
            <div className="md:col-span-4 flex flex-col gap-3">
              <span className="font-headline font-medium text-base text-dark-on-surface">
                {COMPANY_CONTACT.name}
              </span>
              <p className="text-sm leading-6 text-dark-on-surface-variant max-w-sm">
                {COMPANY_CONTACT.address}
              </p>
              <span className="font-mono text-xs text-dark-on-surface-variant/75 tabular-nums">
                Mon–Sat · 09:30–18:30 IST
              </span>
            </div>

            <div className="md:col-span-3 flex flex-col gap-2">
              <span className="text-xs font-medium text-dark-on-surface-variant/75 mb-1">
                WhatsApp &amp; direct tel
              </span>
              {COMPANY_CONTACT.phones.map((p) => (
                <a
                  key={p.display}
                  href={p.wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-dark-on-surface hover:text-dark-secondary transition-colors duration-150 tabular-nums"
                >
                  {p.display}
                </a>
              ))}
            </div>

            <div className="md:col-span-3 flex flex-col gap-2">
              <span className="text-xs font-medium text-dark-on-surface-variant/75 mb-1">
                Email desk
              </span>
              {COMPANY_CONTACT.emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="text-sm text-dark-on-surface hover:text-dark-secondary transition-colors duration-150 break-all"
                >
                  {email}
                </a>
              ))}
            </div>

            <div className="md:col-span-2 flex flex-col gap-2">
              <span className="text-xs font-medium text-dark-on-surface-variant/75 mb-1">
                Navigation
              </span>
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`text-left text-sm transition-colors duration-150 cursor-pointer ${
                    activeRoute === link.id
                      ? 'text-dark-on-surface font-medium'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-dark-on-surface-variant/70">
            <span>© {new Date().getFullYear()} {COMPANY_CONTACT.name}. All rights reserved.</span>
            <span>Vadodara, Gujarat, India · Export desk for 38+ countries</span>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <a
          href={COMPANY_CONTACT.mailtoPrimary}
          aria-label="Email Export Desk"
          className="w-10 h-10 rounded-lg bg-dark-surface-container-low border border-dark-on-surface/15 text-dark-on-surface flex items-center justify-center hover:border-dark-on-surface/35 transition-colors duration-150"
        >
          <Mail className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        </a>
        {isContact ? (
          <a
            href={COMPANY_CONTACT.phones[1].wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-[filter,transform] duration-150"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span>WhatsApp desk</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onOpenQuote('General B2B Export Quotation')}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-[filter,transform] duration-150 cursor-pointer"
          >
            <FileText className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Request quote</span>
          </button>
        )}
      </div>
    </>
  );
}
