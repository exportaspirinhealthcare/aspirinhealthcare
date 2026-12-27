import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '../data/assets';
import { UI_TRANSLATIONS } from '../data/company';
import { LanguageCode, RouteId } from '../types';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onRequestQuote: () => void;
}

export function Header({
  activeRoute,
  onNavigate,
  language,
  onLanguageChange,
  onRequestQuote,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_TRANSLATIONS[language];

  const navItems: { id: RouteId; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'catalog', label: t.navCatalog },
    { id: 'explorer', label: t.navExplorer },
    { id: 'quality', label: t.navQuality },
    { id: 'dashboard', label: t.navDashboard },
    { id: 'contact', label: t.navContact },
  ];

  const handleNav = (id: RouteId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-midnight-navy/95 backdrop-blur-md border-b border-dark-on-surface/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinical-teal rounded-md cursor-pointer"
          aria-label="Aspirin Healthcare Home"
        >
          <span className="bg-clinical-white px-2.5 py-1 rounded-md flex items-center">
            <SafeImage
              src={BRAND_LOGO_URL}
              alt="Aspirin Healthcare"
              className="h-7 w-auto object-contain"
              fallbackLabel="Aspirin Healthcare"
            />
          </span>
        </button>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 ease-ui cursor-pointer ${
                  isActive
                    ? 'text-dark-on-surface'
                    : 'text-dark-on-surface-variant/80 hover:text-dark-on-surface'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[19px] h-[2px] bg-clinical-teal"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className="hidden sm:flex items-center gap-1.5 px-2.5 h-9 rounded-lg border border-dark-on-surface/10 text-dark-on-surface-variant hover:border-dark-on-surface/20 transition-colors duration-150"
            role="group"
            aria-label="Language selector"
          >
            <Globe className="w-4 h-4 text-dark-on-surface-variant shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <select
              aria-label="Select site language"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="bg-transparent border-0 p-0 text-xs font-mono font-normal text-dark-on-surface focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-midnight-navy text-dark-on-surface">EN</option>
              <option value="fr" className="bg-midnight-navy text-dark-on-surface">FR</option>
              <option value="es" className="bg-midnight-navy text-dark-on-surface">ES</option>
              <option value="pt" className="bg-midnight-navy text-dark-on-surface">PT</option>
              <option value="ru" className="bg-midnight-navy text-dark-on-surface">RU</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onRequestQuote}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 h-9 px-4 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-[background-color,filter,transform] duration-150 ease-ui cursor-pointer"
          >
            {t.ctaQuote}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-dark-on-surface/15 text-dark-on-surface hover:border-dark-on-surface/30 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" strokeWidth={1.5} /> : <Menu className="w-4 h-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-dark-on-surface/10 bg-midnight-navy px-4 py-4 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 h-10 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-dark-surface-container-low text-dark-on-surface'
                    : 'text-dark-on-surface-variant hover:bg-dark-surface-container-low/60 hover:text-dark-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 mt-2 border-t border-dark-on-surface/10 flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 h-10 rounded-lg border border-dark-on-surface/15">
              <Globe className="w-4 h-4 text-dark-on-surface-variant" strokeWidth={1.5} aria-hidden="true" />
              <select
                aria-label="Select site language"
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
                className="bg-transparent border-0 text-xs font-mono text-dark-on-surface focus:outline-none"
              >
                <option value="en" className="bg-midnight-navy">EN</option>
                <option value="fr" className="bg-midnight-navy">FR</option>
                <option value="es" className="bg-midnight-navy">ES</option>
                <option value="pt" className="bg-midnight-navy">PT</option>
                <option value="ru" className="bg-midnight-navy">RU</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestQuote();
              }}
              className="flex-1 h-10 px-4 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium active:scale-[0.98] transition-transform cursor-pointer"
            >
              {t.ctaQuote}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
