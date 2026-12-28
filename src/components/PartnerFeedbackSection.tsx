import { useState } from 'react';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { FeedbackRegionGroup, PARTNER_TESTIMONIALS } from '../data/company';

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
              Real export shipments across antimalarials, sterile injectables, pre-filled syringes,
              wound care, and full-container loads—backed by complete dossier and customs support.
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

        {/* Asymmetric editorial grid (first 2 featured wide on All view, clean balanced rows below) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
          {visibleItems.map((item, idx) => {
            const isHeroRow = activeRegion === 'all' && idx < 2;
            const colSpan = isHeroRow ? 'lg:col-span-3' : 'lg:col-span-2';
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
    </section>
  );
}
