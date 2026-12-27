import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Box,
  FileText,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DOSAGE_FORMS,
  getShortDosageLabel,
  PRODUCT_CATALOG,
} from '../data/formulations';
import { FormulationItem, RouteId } from '../types';

interface ProductListPageProps {
  onOpenQuote: (scope: string) => void;
  onNavigate: (route: RouteId) => void;
}

export function ProductListPage({ onOpenQuote, onNavigate }: ProductListPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDosage, setSelectedDosage] = useState<string>('all');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [specItem, setSpecItem] = useState<FormulationItem | null>(null);

  useEffect(() => {
    if (!specItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSpecItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [specItem]);

  const dosageCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of PRODUCT_CATALOG) {
      map[item.dosageForm] = (map[item.dosageForm] || 0) + 1;
    }
    return map;
  }, []);

  const availableClasses = useMemo(() => {
    if (selectedDosage === 'all') return [];
    const seen = new Set<string>();
    for (const item of PRODUCT_CATALOG) {
      if (item.dosageForm === selectedDosage) {
        seen.add(item.drugClass);
      }
    }
    return Array.from(seen);
  }, [selectedDosage]);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isGlobalSearch = trimmedQuery.length > 0;

  const filteredProducts = useMemo(() => {
    return PRODUCT_CATALOG.filter((item) => {
      if (isGlobalSearch) {
        const haystack =
          `${item.name} ${item.dosageForm} ${item.drugClass} ${item.strength} ${item.pack}`.toLowerCase();
        return haystack.includes(trimmedQuery);
      }
      if (selectedDosage !== 'all' && item.dosageForm !== selectedDosage) return false;
      if (selectedClass !== 'all' && item.drugClass !== selectedClass) return false;
      return true;
    });
  }, [isGlobalSearch, trimmedQuery, selectedDosage, selectedClass]);

  const handleSelectDosage = (dosage: string) => {
    setSelectedDosage(dosage);
    setSelectedClass('all');
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedDosage('all');
    setSelectedClass('all');
  };

  const hasActiveFilter = isGlobalSearch || selectedDosage !== 'all' || selectedClass !== 'all';

  return (
    <div className="bg-light-surface text-light-on-surface min-h-screen">
      {/* HERO */}
      <section className="bg-midnight-navy text-dark-on-surface border-b border-dark-on-surface/10 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl flex flex-col gap-3">
            <span className="text-xs font-medium text-dark-secondary">
              Formulation directory · {DOSAGE_FORMS.length} dosage categories
            </span>
            <h1 className="font-display font-medium text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-dark-on-surface">
              Finished formulations &amp; export catalog
            </h1>
            <p className="text-sm sm:text-base leading-6 text-dark-on-surface-variant max-w-[62ch]">
              Search {PRODUCT_CATALOG.length} WHO-GMP certified molecules spanning oral solids,
              sterile injectables, LVP infusions, beta-lactams, hormonal therapies, nutraceuticals,
              topicals, and surgical disposables.
            </p>
          </div>

          <div className="flex items-center divide-x divide-dark-on-surface/15 shrink-0">
            <div className="pr-6 flex flex-col">
              <span className="font-display font-medium text-2xl text-dark-on-surface tabular-nums">
                {PRODUCT_CATALOG.length}
              </span>
              <span className="text-xs text-dark-on-surface-variant">Export SKUs</span>
            </div>
            <div className="px-6 flex flex-col">
              <span className="font-display font-medium text-2xl text-dark-on-surface tabular-nums">
                {DOSAGE_FORMS.length}
              </span>
              <span className="text-xs text-dark-on-surface-variant">Dosage lines</span>
            </div>
            <div className="pl-6 flex flex-col">
              <span className="font-display font-medium text-2xl text-dark-on-surface tabular-nums">
                M1–M5
              </span>
              <span className="text-xs text-dark-on-surface-variant">CTD / ACTD</span>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER BAR & TABLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-6">
        <div className="rounded-2xl bg-clinical-white border border-light-on-surface/10 p-5 flex flex-col gap-5 shadow-[0_1px_2px_rgba(11,28,48,0.04)]">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search molecule, strength, or pack"
                aria-label="Search formulations catalog"
                className="w-full h-10 rounded-lg border border-light-on-surface/15 bg-light-surface pl-10 pr-10 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote('Custom Molecule / Unlisted SKU Inquiry')}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-light-on-surface text-clinical-white text-sm font-medium hover:opacity-90 whitespace-nowrap transition-opacity cursor-pointer"
            >
              <span>Request unlisted SKU</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* Step 1: Dosage form filter controls */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-light-on-surface-variant">
                Filter by dosage form
              </span>
              {isGlobalSearch && (
                <span className="text-xs text-light-secondary">
                  Searching across all dosage forms
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectDosage('all')}
                className={`px-3 h-8 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  !isGlobalSearch && selectedDosage === 'all'
                    ? 'bg-light-on-surface text-clinical-white'
                    : 'bg-light-surface text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                All ({PRODUCT_CATALOG.length})
              </button>
              {DOSAGE_FORMS.map((dosage) => {
                const isSelected = !isGlobalSearch && selectedDosage === dosage;
                return (
                  <button
                    key={dosage}
                    type="button"
                    onClick={() => {
                      if (isGlobalSearch) setSearchQuery('');
                      handleSelectDosage(dosage);
                    }}
                    className={`px-3 h-8 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-light-on-surface text-clinical-white'
                        : 'bg-light-surface text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    {getShortDosageLabel(dosage)} <span className="tabular-nums opacity-75">({dosageCounts[dosage] || 0})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Drug class filter controls */}
          {!isGlobalSearch && selectedDosage !== 'all' && availableClasses.length > 0 && (
            <div className="pt-4 border-t border-light-on-surface/10 flex flex-col gap-2.5">
              <span className="text-xs font-medium text-light-secondary">
                Therapeutic class · {getShortDosageLabel(selectedDosage)}
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedClass('all')}
                  className={`px-3 h-8 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    selectedClass === 'all'
                      ? 'bg-light-secondary text-clinical-white'
                      : 'bg-light-surface text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  All classes
                </button>
                {availableClasses.map((drugClass) => {
                  const isSelected = selectedClass === drugClass;
                  return (
                    <button
                      key={drugClass}
                      type="button"
                      onClick={() => setSelectedClass(drugClass)}
                      className={`px-3 h-8 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-light-secondary text-clinical-white'
                          : 'bg-light-surface text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {drugClass}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Scope summary */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex flex-wrap items-center gap-2 text-sm text-light-on-surface-variant">
            <span className="font-medium text-light-on-surface tabular-nums">
              Showing {filteredProducts.length} of {PRODUCT_CATALOG.length} formulations
            </span>
            {isGlobalSearch ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-xs text-light-secondary font-medium">
                  Query: “{searchQuery.trim()}”
                </span>
              </>
            ) : (
              selectedDosage !== 'all' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-xs text-light-primary font-medium">
                    {getShortDosageLabel(selectedDosage)}
                    {selectedClass !== 'all' ? ` · ${selectedClass}` : ''}
                  </span>
                </>
              )
            )}
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-light-primary hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Table (unboxed typography, zero candy pill scatter) */}
        {filteredProducts.length > 0 ? (
          <div className="rounded-2xl bg-clinical-white border border-light-on-surface/10 overflow-hidden shadow-[0_1px_2px_rgba(11,28,48,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-light-surface border-b border-light-on-surface/10 text-xs font-medium text-light-on-surface-variant">
                    <th className="py-3 px-4 font-medium">Formulation name</th>
                    <th className="py-3 px-4 font-medium">Dosage form</th>
                    <th className="py-3 px-4 font-medium">Therapeutic class</th>
                    <th className="py-3 px-4 font-medium">Available strengths</th>
                    <th className="py-3 px-4 font-medium">Export packing</th>
                    <th className="py-3 px-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-on-surface/8 text-sm">
                  {[...filteredProducts]
                    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
                    .map((item) => (
                      <tr
                        key={`${item.dosageForm}-${item.name}`}
                        className={
                          item.featured
                            ? 'bg-light-secondary-container/20 hover:bg-light-secondary-container/30 transition-colors duration-150'
                            : 'hover:bg-light-surface transition-colors duration-150'
                        }
                      >
                        <td className="py-3.5 px-4 font-medium text-light-on-surface max-w-[290px]">
                          <div className="flex flex-col gap-0.5">
                            <span>{item.name}</span>
                            {item.featured && (
                              <span className="text-xs font-medium text-light-secondary">
                                High-moving · Prompt dispatch
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-light-on-surface-variant whitespace-nowrap">
                          {getShortDosageLabel(item.dosageForm)}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-light-on-surface-variant">
                          {item.drugClass}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-light-on-surface tabular-nums">
                          {item.strength}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-light-on-surface-variant">
                          {item.pack}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSpecItem(item)}
                              className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg border border-light-on-surface/15 bg-clinical-white text-xs font-medium text-light-on-surface hover:border-light-on-surface/35 transition-colors cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5 text-light-on-surface-variant" strokeWidth={1.5} aria-hidden="true" />
                              <span>Specs</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onOpenQuote(
                                  item.featured
                                    ? `${item.name} — Best Price, Quality & Prompt Delivery`
                                    : `${item.name} — ${item.dosageForm} (${item.strength})`
                                )
                              }
                              className="inline-flex items-center px-3 h-8 rounded-lg bg-cta-amber text-on-cta-amber text-xs font-medium hover:brightness-95 transition-[filter] cursor-pointer"
                            >
                              {item.featured ? 'Best price' : 'Quote'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-clinical-white border border-light-on-surface/10 p-12 text-center flex flex-col items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-light-surface flex items-center justify-center text-light-on-surface-variant">
              <Search className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-headline font-medium text-lg text-light-on-surface">
                No matching formulations found
              </h3>
              <p className="text-sm text-light-on-surface-variant mt-1 max-w-md mx-auto">
                Try another molecule name or reset filters to browse all {PRODUCT_CATALOG.length}{' '}
                export formulations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 h-10 rounded-lg bg-light-on-surface text-clinical-white text-sm font-medium cursor-pointer"
              >
                Reset filters
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenQuote(`Custom Molecule Inquiry: ${searchQuery || 'Unlisted SKU'}`)
                }
                className="px-4 h-10 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium cursor-pointer"
              >
                Request custom formulation
              </button>
            </div>
          </div>
        )}
      </section>

      {/* SPECIFICATION MODAL */}
      {specItem && (
        <div
          className="fixed inset-0 z-50 bg-midnight-navy/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSpecItem(null);
          }}
        >
          <div className="w-full max-w-xl rounded-2xl bg-clinical-white text-light-on-surface border border-light-on-surface/10 p-6 sm:p-8 shadow-[0_8px_24px_rgba(11,28,48,0.14)] flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant">
                  <span className="font-medium text-light-primary">
                    {getShortDosageLabel(specItem.dosageForm)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{specItem.drugClass}</span>
                </div>
                <h2
                  id="spec-modal-title"
                  className="font-headline font-medium text-xl sm:text-2xl text-light-on-surface"
                >
                  {specItem.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSpecItem(null)}
                aria-label="Close specification modal"
                className="w-9 h-9 rounded-lg border border-light-on-surface/10 flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-light-on-surface/10">
              <div>
                <span className="text-xs text-light-on-surface-variant">Available strengths</span>
                <p className="font-mono text-sm font-medium text-light-on-surface mt-1 tabular-nums">
                  {specItem.strength}
                </p>
              </div>
              <div>
                <span className="text-xs text-light-on-surface-variant">Standard export packing</span>
                <p className="text-sm font-medium text-light-on-surface mt-1">{specItem.pack}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck
                className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="text-xs sm:text-sm text-light-on-surface-variant leading-6">
                <strong className="text-light-on-surface font-medium block mb-0.5">
                  Regulatory &amp; private-label dossier support
                </strong>
                Available with CTD / ACTD Modules 1–5 dossier compilation, COPP, FSC, signed COA,
                ICH Zone IVb stability reports, and bilingual artwork customization (EN / FR / ES /
                PT / RU).
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setSpecItem(null);
                  onNavigate('explorer');
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg border border-light-on-surface/15 text-light-on-surface text-sm font-medium hover:bg-light-surface transition-colors cursor-pointer"
              >
                <Box className="w-4 h-4 text-light-on-surface-variant" strokeWidth={1.5} aria-hidden="true" />
                <span>Preview 3D pack</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const scope = `${specItem.name} — ${specItem.dosageForm} (${specItem.strength})`;
                  setSpecItem(null);
                  onOpenQuote(scope);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 cursor-pointer"
              >
                <span>Request quotation</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
