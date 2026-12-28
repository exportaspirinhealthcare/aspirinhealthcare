import { useEffect, useState } from 'react';
import { ArrowRight, BadgeCheck, X, ZoomIn } from 'lucide-react';
import {
  FeedbackRegionGroup,
  PARTNER_TESTIMONIALS,
  PartnerFeedbackPhoto,
} from '../data/company';

interface PartnerFeedbackSectionProps {
  onOpenQuote?: (scope: string) => void;
  surface?: 'light' | 'white';
}

const REGION_FILTERS: { id: 'all' | FeedbackRegionGroup; label: string }[] = [
  { id: 'all', label: 'All regions' },
  { id: 'africa', label: 'Africa' },
  { id: 'americas', label: 'Americas & Caribbean' },
  { id: 'pacific-asia', label: 'Pacific & SE Asia' },
];

export function PartnerFeedbackSection({
  onOpenQuote,
  surface = 'light',
}: PartnerFeedbackSectionProps) {
  const [activeRegion, setActiveRegion] = useState<'all' | FeedbackRegionGroup>('all');
  const [zoomPhoto, setZoomPhoto] = useState<PartnerFeedbackPhoto | null>(null);

  useEffect(() => {
    if (!zoomPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomPhoto]);

  const visibleItems =
    activeRegion === 'all'
      ? PARTNER_TESTIMONIALS
      : PARTNER_TESTIMONIALS.filter((item) => item.regionGroup === activeRegion);

  const bgClass = surface === 'white' ? 'bg-clinical-white' : 'bg-light-surface';

  return (
    <section
      id="verified-partner-feedback"
      aria-labelledby="partner-feedback-heading"
      className={`${bgClass} text-light-on-surface py-16 lg:py-24 border-t border-light-on-surface/8`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="text-xs font-medium text-light-secondary">
              Global importer trust · <span className="tabular-nums">{PARTNER_TESTIMONIALS.length}</span> verified supply markets
            </span>
            <h2
              id="partner-feedback-heading"
              className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em] text-light-on-surface text-balance"
            >
              Verified partner feedback
            </h2>
            <p className="text-sm sm:text-[15px] text-light-on-surface-variant leading-6">
              Real export shipments across antimalarials, custom blister tooling, sterile injectables,
              pre-filled syringes, wound care, and full-container loads—backed by complete dossier and
              customs support.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-light-surface-container-low border border-light-on-surface/10 self-start lg:self-auto"
            role="tablist"
            aria-label="Filter partner feedback by region"
          >
            {REGION_FILTERS.map((tab) => {
              const active = activeRegion === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveRegion(tab.id)}
                  className={`px-3 h-8 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-clinical-white text-light-on-surface shadow-[0_1px_2px_rgba(11,28,48,0.06)]'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial grid: full-width spotlight cards for photo-backed case studies, balanced rows below */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
          {visibleItems.map((item, idx) => {
            const hasGallery = Boolean(item.gallery && item.gallery.length > 0);
            let leadingSpotlights = 0;
            while (visibleItems[leadingSpotlights]?.gallery?.length) {
              leadingSpotlights += 1;
            }
            const isHeroRow =
              activeRegion === 'all' &&
              !hasGallery &&
              idx >= leadingSpotlights &&
              idx < leadingSpotlights + 2;
            const colSpan = hasGallery
              ? 'md:col-span-2 lg:col-span-6'
              : isHeroRow
              ? 'lg:col-span-3'
              : 'lg:col-span-2';

            if (hasGallery && item.gallery) {
              return (
                <article
                  key={item.id}
                  className={`${colSpan} rounded-2xl border border-light-primary/15 bg-light-surface-container-lowest p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_1px_2px_rgba(11,28,48,0.05)]`}
                >
                  {/* Narrative column */}
                  <div className="lg:col-span-6 flex flex-col justify-between gap-6 h-full">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                          <span className="font-medium text-light-primary">{item.region}</span>
                          <span aria-hidden="true" className="text-light-on-surface-variant/50">
                            ·
                          </span>
                          <span className="text-light-secondary font-medium">{item.supplyType}</span>
                        </div>
                        <BadgeCheck
                          className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </div>

                      <p className="text-base sm:text-[17px] leading-7 text-light-on-surface">
                        {item.quote}
                      </p>

                      <div className="pt-3 border-t border-light-on-surface/8">
                        <span className="text-xs text-light-on-surface-variant block mb-1">
                          Products &amp; tooling delivered
                        </span>
                        <p className="font-mono text-xs text-light-on-surface leading-5 tabular-nums">
                          {item.products}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-light-on-surface/10 flex items-end justify-between gap-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium text-light-on-surface">{item.name}</span>
                        <span className="text-xs text-light-on-surface-variant">{item.role}</span>
                      </div>
                      {onOpenQuote && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenQuote(`Custom Tooling Inquiry (${item.region}): ${item.products}`)
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Request similar</span>
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Actual production / tooling photo gallery */}
                  <div className="lg:col-span-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-light-on-surface-variant">
                      <span className="font-medium text-light-on-surface">
                        {item.gallery.length === 1
                          ? 'Actual custom pack production sample'
                          : 'Actual machine change-part samples (6, 12, 18 & 24 tablets)'}
                      </span>
                      <span className="hidden sm:inline">Click to inspect</span>
                    </div>
                    <div
                      className={
                        item.gallery.length === 1
                          ? 'grid grid-cols-1'
                          : 'grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3'
                      }
                    >
                      {item.gallery.map((photo) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setZoomPhoto(photo)}
                          aria-label={`Inspect ${photo.label} photo`}
                          className="group relative rounded-xl overflow-hidden border border-light-on-surface/10 bg-light-surface-container-low text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                        >
                          <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                            <img
                              src={photo.src}
                              alt={photo.alt}
                              loading="lazy"
                              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="px-3 py-2 flex items-center justify-between gap-2 bg-clinical-white border-t border-light-on-surface/8">
                            <span className="font-mono text-[11px] font-medium text-light-on-surface tabular-nums">
                              {photo.label}
                            </span>
                            <ZoomIn
                              className="w-3.5 h-3.5 text-light-on-surface-variant group-hover:text-light-primary transition-colors shrink-0"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.id}
                className={`${colSpan} rounded-2xl border border-light-on-surface/10 bg-light-surface-container-lowest p-6 flex flex-col justify-between gap-6 shadow-[0_1px_2px_rgba(11,28,48,0.04)]`}
              >
                <div className="flex flex-col gap-4">
                  {/* Unboxed region + supply metadata */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-medium text-light-primary">{item.region}</span>
                      <span aria-hidden="true" className="text-light-on-surface-variant/50">·</span>
                      <span className="text-light-secondary font-medium">{item.supplyType}</span>
                    </div>
                    <BadgeCheck
                      className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Quote */}
                  <p
                    className={`${
                      isHeroRow ? 'text-[15px] sm:text-base leading-7' : 'text-sm leading-6'
                    } text-light-on-surface`}
                  >
                    {item.quote}
                  </p>

                  {/* Supplied products line */}
                  <div className="pt-3 border-t border-light-on-surface/8">
                    <span className="text-xs text-light-on-surface-variant block mb-1">
                      Products supplied
                    </span>
                    <p className="font-mono text-xs text-light-on-surface leading-5 tabular-nums">
                      {item.products}
                    </p>
                  </div>
                </div>

                {/* Attribution footer */}
                <div className="pt-4 border-t border-light-on-surface/10 flex items-end justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-light-on-surface">{item.name}</span>
                    <span className="text-xs text-light-on-surface-variant">{item.role}</span>
                  </div>
                  {onOpenQuote && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuote(`Similar Supply Inquiry (${item.region}): ${item.products}`)
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox for inspecting actual blister change-part photos */}
      {zoomPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={zoomPhoto.alt}
          onClick={() => setZoomPhoto(null)}
        >
          <div
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-clinical-white shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-light-on-surface/10">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-light-on-surface">
                  {zoomPhoto.caption || zoomPhoto.label}
                </span>
                <span className="text-xs text-light-on-surface-variant">
                  {zoomPhoto.detail || zoomPhoto.alt}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                aria-label="Close photo preview"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <div className="bg-slate-100 max-h-[75vh] flex items-center justify-center p-3">
              <img
                src={zoomPhoto.src}
                alt={zoomPhoto.alt}
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
