import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  Lock,
  LockOpen,
  PackageOpen,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { Pack3DViewer } from '../components/Pack3DViewer';
import { SafeImage } from '../components/SafeImage';
import { PARTNER_PROFILES, PARTNER_TESTIMONIALS } from '../data/company';
import {
  DEFAULT_SAVED_DESIGNS,
  HD_PORTFOLIO_ITEMS,
  loadCustomDesignsFromStorage,
  saveCustomDesignsToStorage,
} from '../data/products3d';
import { PackType, SavedDesign } from '../types';

const PARTNER_STORAGE_KEY = 'aspirin_partner_session_v1';

interface ClientDashboardPageProps {
  onOpenQuote: (scope: string, defaults?: { company?: string; email?: string }) => void;
  onEditInStudio: (productId: string) => void;
  onOpenExplorer: () => void;
}

const FILTER_OPTIONS: { value: 'all' | PackType; label: string }[] = [
  { value: 'all', label: 'All Packs' },
  { value: 'carton-blister', label: 'Carton + Blister' },
  { value: 'vial-carton', label: 'Vial + Carton' },
  { value: 'ampoule-box', label: 'Ampoule Box' },
  { value: 'gummies-jar', label: 'Jar / Bottle' },
];

export function ClientDashboardPage({
  onOpenQuote,
  onEditInStudio,
  onOpenExplorer,
}: ClientDashboardPageProps) {
  const savedSectionRef = useRef<HTMLElement | null>(null);

  const [customDesigns, setCustomDesigns] = useState<SavedDesign[]>(() =>
    loadCustomDesignsFromStorage()
  );
  const savedDesigns = useMemo(
    () => [...customDesigns, ...DEFAULT_SAVED_DESIGNS],
    [customDesigns]
  );

  const [activeFilter, setActiveFilter] = useState<'all' | PackType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllDesigns, setShowAllDesigns] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(savedDesigns[0]?.id || 'design-telmi40');

  // Partner session state
  const [partnerLocked, setPartnerLocked] = useState(false);
  const [activePartnerCode, setActivePartnerCode] = useState('MEDLINK-2026');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('procurement@medlink-wa.com');
  const [loginCode, setLoginCode] = useState('MEDLINK-2026');
  const [loginError, setLoginError] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PARTNER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.locked === 'boolean') setPartnerLocked(parsed.locked);
        if (parsed && parsed.code && PARTNER_PROFILES[parsed.code]) {
          setActivePartnerCode(parsed.code);
          setLoginEmail(PARTNER_PROFILES[parsed.code].email);
          setLoginCode(parsed.code);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const currentPartner =
    PARTNER_PROFILES[activePartnerCode] || PARTNER_PROFILES['MEDLINK-2026'];

  const selectedDesign = useMemo(
    () => savedDesigns.find((d) => d.id === selectedId) || savedDesigns[0],
    [savedDesigns, selectedId]
  );

  const filteredDesigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return savedDesigns.filter((d) => {
      const matchType = activeFilter === 'all' || d.packType === activeFilter;
      const matchQuery =
        !q ||
        d.brand.toLowerCase().includes(q) ||
        d.generic.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [savedDesigns, activeFilter, searchQuery]);

  const isFiltering = activeFilter !== 'all' || searchQuery.trim().length > 0;
  const visibleDesigns =
    showAllDesigns || isFiltering ? filteredDesigns : filteredDesigns.slice(0, 6);

  const handleDeleteCustom = (id: string) => {
    const next = customDesigns.filter((d) => d.id !== id);
    setCustomDesigns(next);
    saveCustomDesignsToStorage(next);
    if (selectedId === id) {
      setSelectedId(next[0]?.id || DEFAULT_SAVED_DESIGNS[0].id);
    }
  };

  const handlePartnerLogin = (e: FormEvent) => {
    e.preventDefault();
    const code = loginCode.trim().toUpperCase();
    if (!PARTNER_PROFILES[code]) {
      setLoginError(true);
      return;
    }
    setActivePartnerCode(code);
    setPartnerLocked(false);
    setLoginError(false);
    setLoginModalOpen(false);
    try {
      window.localStorage.setItem(PARTNER_STORAGE_KEY, JSON.stringify({ locked: false, code }));
    } catch {
      // ignore
    }
  };

  const handleLockToggle = (lock?: boolean) => {
    const nextLocked = typeof lock === 'boolean' ? lock : !partnerLocked;
    setPartnerLocked(nextLocked);
    try {
      window.localStorage.setItem(
        PARTNER_STORAGE_KEY,
        JSON.stringify({ locked: nextLocked, code: activePartnerCode })
      );
    } catch {
      // ignore
    }
  };

  const quoteDefaults = partnerLocked
    ? undefined
    : { company: currentPartner.company, email: currentPartner.email };

  return (
    <div className="min-h-screen">
      {/* 1. PARTNER DASHBOARD HEADER & KPI SUMMARY */}
      <section className="bg-midnight-navy py-12 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-dark-secondary">
                  {partnerLocked
                    ? 'B2B PARTNER PORTAL · GUEST PREVIEW (LOCKED)'
                    : currentPartner.badge}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] ${
                    partnerLocked
                      ? 'bg-dark-surface-container border border-dark-outline-variant text-cta-amber'
                      : 'bg-dark-secondary-container text-dark-on-secondary-container'
                  }`}
                >
                  {partnerLocked ? 'LOCKED · SIGN IN REQUIRED' : 'VERIFIED PARTNER'}
                </span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] lg:leading-[52px] text-dark-on-surface text-balance">
                Client Dashboard &amp; Saved Custom Designs
              </h1>
              <p className="text-lg text-dark-on-surface-variant">
                Inspect saved 3D private-label packs in real time, monitor CTD M1–M5 registration
                status, and reorder active export batches directly from one workspace.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setLoginError(false);
                  setLoginModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-3 rounded border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface text-sm font-semibold hover:border-clinical-teal transition-colors cursor-pointer"
              >
                {partnerLocked ? <Lock className="w-4 h-4 text-cta-amber" /> : <LockOpen className="w-4 h-4 text-clinical-teal" />}
                <span>{partnerLocked ? 'Partner Sign-In' : 'Switch Partner / Lock'}</span>
              </button>
              <button
                type="button"
                onClick={onOpenExplorer}
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-cta-amber text-on-cta-amber text-sm font-semibold hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Design in 3D Studio</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex flex-col gap-1">
              <span className="font-mono text-xs text-dark-on-surface-variant">
                SAVED CUSTOM DESIGNS
              </span>
              <span className="font-display font-bold text-3xl text-dark-on-surface tabular-nums">
                {savedDesigns.length}
              </span>
              <span className="text-xs font-semibold text-dark-secondary">Synced with 3D Studio</span>
            </div>
            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex flex-col gap-1">
              <span className="font-mono text-xs text-dark-on-surface-variant">
                ACTIVE CTD DOSSIERS
              </span>
              <span className="font-display font-bold text-3xl text-dark-on-surface tabular-nums">
                12
              </span>
              <span className="text-xs font-semibold text-dark-secondary">M1–M5 MoH Filing Ready</span>
            </div>
            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex flex-col gap-1">
              <span className="font-mono text-xs text-dark-on-surface-variant">
                PRODUCTION ORDERS
              </span>
              <span className="font-display font-bold text-3xl text-dark-on-surface tabular-nums">
                03
              </span>
              <span className="text-xs font-semibold text-dark-primary">2× FCL Consolidated</span>
            </div>
            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-5 flex flex-col gap-1">
              <span className="font-mono text-xs text-dark-on-surface-variant">
                QUALITY COMPLIANCE
              </span>
              <span className="font-display font-bold text-3xl text-dark-on-surface tabular-nums">
                WHO-GMP
              </span>
              <span className="text-xs font-semibold text-dark-secondary">EU-GMP &amp; PIC/S Ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SAVED DESIGNS & LIVE 3D INSPECTOR */}
      <section
        id="saved-designs-section"
        ref={savedSectionRef}
        className="bg-light-surface text-light-on-surface py-16 border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-light-secondary tracking-wide">
                PRIVATE LABEL VAULT · LIVE 3D PREVIEW
              </span>
              <h2 className="font-headline font-semibold text-3xl text-light-on-surface">
                Saved Custom Packaging Designs
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTER_OPTIONS.map((f) => {
                const active = activeFilter === f.value;
                return (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => setActiveFilter(f.value)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search saved brands..."
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest pl-8 pr-3 py-1.5 text-xs text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Cards Grid */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {visibleDesigns.length === 0 ? (
                <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-10 text-center flex flex-col items-center gap-2">
                  <PackageOpen className="w-8 h-8 text-light-on-surface-variant" />
                  <p className="font-semibold text-light-on-surface">No matching saved designs</p>
                  <p className="text-sm text-light-on-surface-variant">
                    Clear your filter or create a new custom pack in the 3D Studio.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {visibleDesigns.map((d) => {
                    const active = d.id === selectedDesign.id;
                    return (
                      <article
                        key={d.id}
                        className={`rounded-md bg-light-surface-container-lowest p-5 flex flex-col justify-between gap-4 h-full ${
                          active
                            ? 'border-2 border-clinical-teal shadow-md'
                            : 'border border-light-outline-variant'
                        }`}
                      >
                        <div className="flex flex-col gap-1">
                          <h3 className="text-base font-semibold text-light-on-surface">{d.brand}</h3>
                          <p className="text-xs text-light-on-surface-variant">
                            {d.generic} · {d.pack}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedId(d.id)}
                            className={`flex-1 py-2 px-3 rounded text-xs font-semibold hover:opacity-95 cursor-pointer ${
                              active
                                ? 'bg-clinical-teal text-on-clinical-teal'
                                : 'bg-light-primary text-light-on-primary'
                            }`}
                          >
                            {active ? 'Inspecting 3D' : 'Inspect in 3D'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenQuote(`Saved Design Quote: ${d.brand}`, quoteDefaults)}
                            className="py-2 px-3 rounded border border-light-outline-variant bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                          >
                            Quote
                          </button>
                          {!d.isDefault && (
                            <button
                              type="button"
                              onClick={() => handleDeleteCustom(d.id)}
                              aria-label={`Delete ${d.brand}`}
                              className="p-2 rounded border border-light-outline-variant text-error hover:bg-light-surface-container-low cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {(filteredDesigns.length > 6 || isFiltering) && (
                <div className="flex items-center justify-between gap-4 pt-3 border-t border-light-outline-variant">
                  <span className="font-mono text-xs text-light-on-surface-variant">
                    Showing {visibleDesigns.length} of {filteredDesigns.length} products
                  </span>
                  {filteredDesigns.length > 6 && !isFiltering && (
                    <button
                      type="button"
                      onClick={() => setShowAllDesigns((prev) => !prev)}
                      className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-xs font-semibold text-light-primary hover:bg-light-surface-container-low cursor-pointer"
                    >
                      {showAllDesigns
                        ? 'Show Compact View (6)'
                        : `Show All ${filteredDesigns.length} Products`}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Pinned Live 3D Inspector */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-midnight-navy text-dark-on-surface border border-dark-on-surface/10 p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-dark-secondary">
                  LIVE 3D INSPECTOR · DRAG TO ORBIT
                </span>
                <span className="px-2.5 py-0.5 rounded bg-dark-primary-container text-dark-on-primary-container font-mono text-[11px]">
                  {selectedDesign.pack}
                </span>
              </div>

              <Pack3DViewer
                packType={selectedDesign.packType}
                brand={selectedDesign.brand}
                generic={selectedDesign.generic}
                pack={selectedDesign.pack}
                primary={selectedDesign.primary}
                accent={selectedDesign.accent}
                layout={selectedDesign.layout}
                lang={selectedDesign.lang}
                initialZ={4.6}
                className="w-full h-[320px]"
                ariaLabel={`Live 3D inspection of ${selectedDesign.brand}`}
              />

              <div className="flex flex-col gap-1 pt-2 border-t border-dark-outline-variant">
                <h3 className="font-headline font-semibold text-xl text-dark-on-surface">
                  {selectedDesign.brand}
                </h3>
                <p className="text-sm text-dark-on-surface-variant">{selectedDesign.generic}</p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onEditInStudio(selectedDesign.id)}
                  className="py-2.5 px-3 rounded border border-dark-outline-variant bg-dark-surface-container-low text-xs font-semibold text-dark-on-surface hover:border-clinical-teal cursor-pointer"
                >
                  Edit in 3D Studio
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote(
                      `Saved Design Quote: ${selectedDesign.brand} (${selectedDesign.pack})`,
                      quoteDefaults
                    )
                  }
                  className="py-2.5 px-3 rounded bg-cta-amber text-on-cta-amber text-xs font-semibold hover:opacity-95 cursor-pointer"
                >
                  Quote This Pack
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. HD PORTFOLIO GALLERY */}
      <section className="bg-light-surface-container-low text-light-on-surface py-16 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-light-secondary">STUDIO RENDERS</span>
            <h2 className="font-headline font-semibold text-2xl sm:text-3xl text-light-on-surface">
              Branded Portfolio Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HD_PORTFOLIO_ITEMS.map((item) => (
              <article
                key={item.id}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between h-full"
              >
                <div className="bg-clinical-white p-4 h-44 flex items-center justify-center border-b border-light-outline-variant">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4 flex flex-col justify-between gap-3 flex-1">
                  <div>
                    <span className="font-mono text-[10px] text-light-secondary">{item.badge}</span>
                    <h3 className="text-sm font-semibold text-light-on-surface mt-0.5">{item.title}</h3>
                    <p className="text-xs text-light-on-surface-variant mt-0.5">{item.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      savedSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="w-full py-2 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-95 cursor-pointer"
                  >
                    Inspect in 3D
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTD DOSSIER & BATCH RELEASE STATUS */}
      <section className="bg-midnight-navy text-dark-on-surface py-16 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-dark-secondary">
                REGULATORY &amp; DISPATCH TRACKER
              </span>
              <h2 className="font-headline font-semibold text-2xl sm:text-3xl text-dark-on-surface">
                CTD Dossier &amp; Batch Release Status
              </h2>
            </div>
            <button
              type="button"
              onClick={() => (partnerLocked ? setLoginModalOpen(true) : handleLockToggle(true))}
              className="px-4 py-2 rounded border border-dark-outline-variant bg-dark-surface-container-low text-xs font-semibold text-dark-on-surface hover:border-clinical-teal cursor-pointer self-start sm:self-auto"
            >
              {partnerLocked ? 'Unlock Dossier View' : 'Preview Locked View'}
            </button>
          </div>

          {partnerLocked ? (
            <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-10 text-center flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-cta-amber">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-headline font-semibold text-xl text-dark-on-surface">
                Partner Dossiers &amp; Batch Status Are Protected
              </h3>
              <p className="text-sm text-dark-on-surface-variant max-w-md">
                Sign in with your verified Partner Access Code (try{' '}
                <strong className="font-mono text-dark-secondary">MEDLINK-2026</strong> or{' '}
                <strong className="font-mono text-dark-secondary">MEKONG-2026</strong>) to view
                CTD M1–M5 status and batch dispatch actions.
              </p>
              <button
                type="button"
                onClick={() => setLoginModalOpen(true)}
                className="px-6 py-3 rounded bg-cta-amber text-on-cta-amber text-sm font-semibold hover:opacity-95 cursor-pointer"
              >
                Sign In With Access Code
              </button>
            </div>
          ) : (
            <div className="rounded-lg border border-dark-outline-variant overflow-x-auto bg-dark-surface-container-low">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead className="bg-dark-surface-container-lowest border-b border-dark-outline-variant">
                  <tr className="font-mono text-xs text-dark-secondary">
                    <th className="px-5 py-3.5">Product &amp; Pack</th>
                    <th className="px-5 py-3.5">Target Authority</th>
                    <th className="px-5 py-3.5">CTD Modules</th>
                    <th className="px-5 py-3.5">Current Stage</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-outline-variant text-sm">
                  {currentPartner.dossiers.map((row) => (
                    <tr key={row.brand} className="hover:bg-dark-surface-container/40 transition-colors">
                      <td className="px-5 py-4">
                        <span className="block font-semibold text-dark-on-surface">{row.brand}</span>
                        <span className="block font-mono text-xs text-dark-on-surface-variant">
                          {row.spec}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-dark-on-surface">{row.authority}</td>
                      <td className="px-5 py-4 font-mono text-xs text-dark-secondary">
                        {row.modules}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full font-mono text-xs ${
                            row.stageTone === 'success'
                              ? 'bg-dark-secondary-container text-dark-on-secondary-container'
                              : 'bg-dark-primary-container text-dark-on-primary-container'
                          }`}
                        >
                          {row.stage}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenQuote(row.actionScope, quoteDefaults)}
                          className="px-3 py-1.5 rounded bg-dark-surface-container border border-dark-outline-variant text-xs font-semibold text-dark-on-surface hover:border-clinical-teal cursor-pointer"
                        >
                          {row.actionLabel}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* 5. PARTNER TESTIMONIALS */}
      <section className="bg-light-surface text-light-on-surface py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-light-secondary">GLOBAL IMPORTER TRUST</span>
            <h2 className="font-headline font-semibold text-2xl sm:text-3xl text-light-on-surface">
              Verified Partner Feedback
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNER_TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] ${
                        item.tone === 'primary'
                          ? 'bg-light-primary-container text-light-on-primary-container'
                          : 'bg-light-secondary-container text-light-on-secondary-container'
                      }`}
                    >
                      {item.region}
                    </span>
                    <BadgeCheck className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-[15px] leading-6 text-light-on-surface">{item.quote}</p>
                </div>
                <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-light-on-surface">{item.name}</span>
                  <span className="text-xs text-light-on-surface-variant">{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNER ACCESS CODE MODAL */}
      {loginModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-midnight-navy/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLoginModalOpen(false);
          }}
        >
          <div className="w-full max-w-md rounded-2xl bg-light-surface-container-lowest text-light-on-surface border border-light-on-surface/10 p-6 sm:p-8 shadow-[0_8px_24px_rgba(11,28,48,0.12)] flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-light-secondary">GATED CLIENT PORTAL</span>
                <h3 id="partner-modal-title" className="font-headline font-semibold text-xl text-light-on-surface mt-1">
                  Partner Portal Sign-In
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                aria-label="Close partner sign-in modal"
                className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container-low cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePartnerLogin} className="flex flex-col gap-4">
              <div>
                <label htmlFor="p-email" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                  Partner Business Email
                </label>
                <input
                  id="p-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>
              <div>
                <label htmlFor="p-code" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                  Partner Access Code
                </label>
                <input
                  id="p-code"
                  type="text"
                  required
                  value={loginCode}
                  onChange={(e) => setLoginCode(e.target.value)}
                  placeholder="e.g. MEDLINK-2026"
                  className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm font-mono text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] text-light-on-surface-variant">
                  QUICK DEMO PARTNER PROFILES:
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setLoginEmail('procurement@medlink-wa.com');
                      setLoginCode('MEDLINK-2026');
                      setLoginError(false);
                    }}
                    className="px-2.5 py-1 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-[11px] text-light-primary hover:border-light-primary cursor-pointer"
                  >
                    MEDLINK-2026 (West Africa)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginEmail('regulatory@mekonghealth.kh');
                      setLoginCode('MEKONG-2026');
                      setLoginError(false);
                    }}
                    className="px-2.5 py-1 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-[11px] text-light-secondary hover:border-light-secondary cursor-pointer"
                  >
                    MEKONG-2026 (SE Asia)
                  </button>
                </div>
              </div>

              {loginError && (
                <p className="p-2.5 rounded bg-error-container text-on-error-container text-xs font-semibold">
                  Invalid access code. Use MEDLINK-2026, MEKONG-2026, or request a partner code below.
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 cursor-pointer"
                >
                  Unlock Partner Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleLockToggle(true);
                    setLoginModalOpen(false);
                  }}
                  className="py-2.5 px-4 rounded border border-light-outline-variant bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  Lock Portal
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLoginModalOpen(false);
                  onOpenQuote('Request New Partner Portal Access Code');
                }}
                className="text-xs font-semibold text-light-primary hover:underline text-center cursor-pointer"
              >
                New Importer? Request a Partner Access Code
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
