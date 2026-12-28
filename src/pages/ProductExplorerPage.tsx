import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Edit3,
  Layers,
  Paintbrush,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Pack3DViewer, Pack3DViewerHandle } from '../components/Pack3DViewer';
import { SafeImage } from '../components/SafeImage';
import {
  HD_PORTFOLIO_ITEMS,
  loadCustomDesignsFromStorage,
  PRODUCTS_3D,
  saveCustomDesignsToStorage,
  STUDIO_COLORWAYS,
} from '../data/products3d';
import { LabelLayout, PackType, Product3D, SavedDesign } from '../types';

interface ProductExplorerPageProps {
  requestedProductId?: string | null;
  focusStudio?: boolean;
  onOpenQuote: (scope: string) => void;
}

const CATEGORY_TABS = [
  { id: 'all', label: 'All Lines' },
  { id: 'injectables', label: 'Injectables' },
  { id: 'oral-solids', label: 'Oral Solids' },
  { id: 'nutraceuticals', label: 'Nutraceuticals' },
  { id: 'ortho-implants', label: 'Ortho Implants' },
  { id: 'specialty', label: 'Specialty & Topical' },
];

const DOSAGE_OPTIONS = [
  { value: 'all', label: 'All Dosage Forms' },
  { value: 'Tablet', label: 'Tablets' },
  { value: 'Capsule', label: 'Capsules' },
  { value: 'Ampoule', label: 'Ampoules' },
  { value: 'Vial', label: 'Dry Powder Vials' },
  { value: 'LVP Bottle', label: 'LVP Bottles' },
  { value: 'Gummies', label: 'Gummies' },
  { value: 'Sachet', label: 'Sachets' },
  { value: 'Effervescent', label: 'Effervescent' },
  { value: 'Liquid Wash', label: 'Liquid Wash' },
  { value: 'Oral Suspension', label: 'Oral Suspension' },
  { value: 'Ortho Implant Set', label: 'Ortho Implant Set' },
];

const PACK_ARCHITECTURE_OPTIONS: { value: PackType; label: string }[] = [
  { value: 'vial-carton', label: 'Sterile Injection Vial + Carton' },
  { value: 'carton-blister', label: 'Tablet Carton + Foil Blister Strip' },
  { value: 'strip-4x4', label: 'Effervescent Foil Strip (4 x 4) + Carton' },
  { value: 'sachet-box', label: 'Oral Jelly Sachet + Display Box' },
  { value: 'ampoule-box', label: 'Ampoule Tray + Carton (10 x 3 mL)' },
  { value: 'lvp-bottle', label: 'LVP IV Infusion Bottle' },
  { value: 'liquid-bottle', label: 'Syrup / Liquid Bottle + Carton' },
  { value: 'gummies-jar', label: 'Nutraceutical Gummies Jar' },
  { value: 'ortho-tray', label: 'Ortho Implant Surgical Tray' },
];

const LAYOUT_OPTIONS: { value: LabelLayout; label: string }[] = [
  { value: 'clinical-band', label: 'Clinical Top Band' },
  { value: 'diagonal-split', label: 'Diagonal Modern Split' },
  { value: 'sterile-stripe', label: 'Sterile Hospital Stripe' },
  { value: 'bilingual-tender', label: 'Bilingual Tender Block' },
];

export function ProductExplorerPage({
  requestedProductId,
  focusStudio,
  onOpenQuote,
}: ProductExplorerPageProps) {
  const explorerViewerRef = useRef<Pack3DViewerHandle | null>(null);
  const explorerSectionRef = useRef<HTMLElement | null>(null);
  const studioSectionRef = useRef<HTMLElement | null>(null);

  const [customDesigns, setCustomDesigns] = useState<SavedDesign[]>(() =>
    loadCustomDesignsFromStorage()
  );

  // Merge catalog products with any custom saved designs from localStorage
  const allProducts = useMemo<Product3D[]>(() => {
    const merged = [...PRODUCTS_3D];
    customDesigns.forEach((d) => {
      if (d && d.id && !merged.some((p) => p.id === d.id)) {
        merged.push({
          id: d.id,
          name: d.brand || 'CUSTOM PRODUCT',
          generic: d.generic || 'Custom Formulation',
          category:
            d.packType === 'vial-carton' ||
            d.packType === 'ampoule-box' ||
            d.packType === 'lvp-bottle'
              ? 'injectables'
              : d.packType === 'gummies-jar'
                ? 'nutraceuticals'
                : d.packType === 'ortho-tray'
                  ? 'ortho-implants'
                  : d.packType === 'sachet-box'
                    ? 'specialty'
                    : 'oral-solids',
          form:
            d.packType === 'vial-carton'
              ? 'Vial'
              : d.packType === 'ampoule-box'
                ? 'Ampoule'
                : d.packType === 'lvp-bottle'
                  ? 'LVP Bottle'
                  : d.packType === 'gummies-jar'
                    ? 'Gummies'
                    : d.packType === 'ortho-tray'
                      ? 'Ortho Implant Set'
                      : d.packType === 'sachet-box'
                        ? 'Sachet'
                        : d.packType === 'strip-4x4'
                          ? 'Effervescent'
                          : 'Tablet',
          pack: d.pack || '10 x 10 Pack',
          division: 'CUSTOM 3D DESIGN',
          market: 'Global Export',
          primary: d.primary || '#0B2545',
          accent: d.accent || '#0D9488',
          layout: d.layout || 'clinical-band',
          packType: d.packType || 'carton-blister',
          photo: '',
          use: 'Custom private-label 3D packaging concept synced from Client Dashboard.',
        });
      }
    });
    return merged;
  }, [customDesigns]);

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeDosage, setActiveDosage] = useState('all');
  const [selectedId, setSelectedId] = useState<string>(
    requestedProductId && allProducts.some((p) => p.id === requestedProductId)
      ? requestedProductId
      : 'ceftriaxone-1000'
  );
  const [isExploded, setIsExploded] = useState(false);
  const [brandDialogOpen, setBrandDialogOpen] = useState(false);
  const [customBrandInput, setCustomBrandInput] = useState('');

  // Studio state
  const [stPackType, setStPackType] = useState<PackType>('vial-carton');
  const [stBrand, setStBrand] = useState('Ceftriaxone Injection 1000 mg');
  const [stGeneric, setStGeneric] = useState('Ceftriaxone Sodium for Injection USP 1000 mg');
  const [stPackSize, setStPackSize] = useState('1000 mg Vial + Carton');
  const [stLayout, setStLayout] = useState<LabelLayout>('clinical-band');
  const [stLang, setStLang] = useState('EN / FR');
  const [stPrimary, setStPrimary] = useState(STUDIO_COLORWAYS[0].primary);
  const [stAccent, setStAccent] = useState(STUDIO_COLORWAYS[0].accent);
  const [stPaletteLabel, setStPaletteLabel] = useState(STUDIO_COLORWAYS[0].label);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return allProducts.filter(
      (p) =>
        (activeCategory === 'all' || p.category === activeCategory) &&
        (activeDosage === 'all' || p.form === activeDosage)
    );
  }, [allProducts, activeCategory, activeDosage]);

  const currentProduct = useMemo(() => {
    return allProducts.find((p) => p.id === selectedId) || allProducts[0];
  }, [allProducts, selectedId]);

  useEffect(() => {
    if (requestedProductId && allProducts.some((p) => p.id === requestedProductId)) {
      const target = allProducts.find((p) => p.id === requestedProductId)!;
      setSelectedId(target.id);
      setStPackType(target.packType);
      setStBrand(target.name);
      setStGeneric(target.generic);
      setStPackSize(target.pack);
      setStLayout(target.layout);
      setStPrimary(target.primary);
      setStAccent(target.accent);
      if (focusStudio) {
        setTimeout(() => studioSectionRef.current?.scrollIntoView({ behavior: 'smooth' }), 150);
      }
    }
  }, [requestedProductId, focusStudio, allProducts]);

  const handleFilterCategory = (cat: string) => {
    setActiveCategory(cat);
    const next = allProducts.filter(
      (p) =>
        (cat === 'all' || p.category === cat) &&
        (activeDosage === 'all' || p.form === activeDosage)
    );
    if (next.length && !next.some((p) => p.id === selectedId)) {
      setSelectedId(next[0].id);
    }
  };

  const handleFilterDosage = (form: string) => {
    setActiveDosage(form);
    const next = allProducts.filter(
      (p) =>
        (activeCategory === 'all' || p.category === activeCategory) &&
        (form === 'all' || p.form === form)
    );
    if (next.length && !next.some((p) => p.id === selectedId)) {
      setSelectedId(next[0].id);
    }
  };

  const loadPresetIntoStudio = (preset: {
    packType: PackType;
    brand: string;
    generic: string;
    pack: string;
    primary: string;
    accent: string;
    layout: LabelLayout;
  }) => {
    setStPackType(preset.packType);
    setStBrand(preset.brand);
    setStGeneric(preset.generic);
    setStPackSize(preset.pack);
    setStLayout(preset.layout);
    setStPrimary(preset.primary);
    setStAccent(preset.accent);
    const matchedPalette = STUDIO_COLORWAYS.find((c) => c.primary === preset.primary);
    setStPaletteLabel(matchedPalette ? matchedPalette.label : 'Custom');
    studioSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const inspectInExplorer = (id: string) => {
    setActiveCategory('all');
    setActiveDosage('all');
    setSelectedId(id);
    explorerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSaveDesign = () => {
    const newDesign: SavedDesign = {
      id: `custom-${Date.now()}`,
      brand: stBrand.trim() || 'CUSTOM BRAND',
      generic: stGeneric.trim() || 'Custom Formulation',
      pack: stPackSize.trim() || '10 x 10',
      packType: stPackType,
      primary: stPrimary,
      accent: stAccent,
      layout: stLayout,
      lang: `CUSTOM · ${stLang}`,
      status: 'Saved from 3D Studio',
      isDefault: false,
    };
    const next = [newDesign, ...customDesigns];
    setCustomDesigns(next);
    saveCustomDesignsToStorage(next);
    setSaveFeedback(`Saved "${newDesign.brand}" to Showcase & Client Dashboard.`);
    setTimeout(() => setSaveFeedback(null), 4000);
  };

  const explorerBrandLabel = customBrandInput.trim() || currentProduct.name;
  const isHdPhoto =
    currentProduct.id === 'aspiforce' ||
    (currentProduct.photo &&
      Object.values(HD_PORTFOLIO_ITEMS).some((i) => i.image === currentProduct.photo));

  return (
    <div className="min-h-screen">
      {/* 1. HERO HEADER */}
      <section className="bg-midnight-navy py-12 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-3xl">
            <span className="font-mono text-xs text-dark-secondary tracking-wide">
              INTERACTIVE 3D CATALOGUE &amp; PRIVATE LABEL STUDIO
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] lg:leading-[52px] text-dark-on-surface text-balance">
              Inspect Formulations in 3D &amp; Brand Your Own Pack
            </h1>
            <p className="text-lg text-dark-on-surface-variant">
              Rotate WHO-aligned 3D cartons, sterile glass vials, tablet blisters, 4 × 4
              effervescent foil strips, oral jelly sachets, and infusion bottles on a studio stage.
            </p>
          </div>
          <a
            href="#private-label-studio"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface text-sm font-semibold hover:border-clinical-teal transition-colors"
          >
            <Paintbrush className="w-4 h-4 text-clinical-teal" aria-hidden="true" />
            <span>Open Private Label Studio</span>
          </a>
        </div>
      </section>

      {/* 2. 3D PRODUCT EXPLORER */}
      <section
        id="explorer-3d"
        ref={explorerSectionRef}
        className="bg-midnight-navy py-16 border-b border-dark-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          {/* Category & Dosage Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-dark-outline-variant">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product category filter">
              {CATEGORY_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleFilterCategory(tab.id)}
                    className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-clinical-teal text-on-clinical-teal'
                        : 'bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="dosage-filter" className="text-xs font-mono text-dark-on-surface-variant">
                DOSAGE:
              </label>
              <select
                id="dosage-filter"
                value={activeDosage}
                onChange={(e) => handleFilterDosage(e.target.value)}
                className="rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface text-xs px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-clinical-teal"
              >
                {DOSAGE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Product Selector Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 max-h-[240px] overflow-y-auto pr-1">
            {filteredProducts.map((p) => {
              const active = p.id === currentProduct.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`text-left p-3 rounded-md border transition-colors cursor-pointer ${
                    active
                      ? 'bg-dark-surface-container border-clinical-teal text-dark-on-surface'
                      : 'bg-dark-surface-container-low border-dark-outline-variant text-dark-on-surface-variant hover:border-clinical-teal'
                  }`}
                >
                  <span className="block font-mono text-[11px] text-dark-secondary truncate">
                    {p.form}
                  </span>
                  <span className="block text-sm font-semibold text-dark-on-surface truncate">
                    {p.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Main 3D Stage + Spec Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 relative rounded-2xl bg-white border border-slate-200/80 shadow-md p-4 flex flex-col justify-between min-h-[480px]">
              <div className="flex items-center justify-between gap-2 pb-2.5 z-10">
                <span className="font-mono text-[11px] font-medium text-[#0B2545]">
                  {customBrandInput.trim()
                    ? `Live brand · ${customBrandInput.trim().toUpperCase()}`
                    : 'Studio 3D scene · Drag to orbit · Scroll to zoom'}
                </span>
                <span className="px-2.5 py-1 rounded bg-[#0B2545] text-white font-mono text-[11px]">
                  {currentProduct.pack}
                </span>
              </div>

              <Pack3DViewer
                ref={explorerViewerRef}
                packType={currentProduct.packType}
                brand={explorerBrandLabel}
                generic={currentProduct.generic}
                pack={currentProduct.pack}
                primary={currentProduct.primary}
                accent={currentProduct.accent}
                layout={currentProduct.layout}
                lang={currentProduct.market.split(' ')[0]}
                exploded={isExploded}
                initialZ={4.8}
                className="w-full h-[380px] sm:h-[420px] border border-slate-200/70"
                ariaLabel={`Interactive 3D preview of ${explorerBrandLabel}`}
              />

              {/* Controls Bar (kept outside WebGL overlay so no backdrop-blur over canvas) */}
              <div className="flex flex-col gap-2 pt-3 border-t border-slate-200/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => explorerViewerRef.current?.resetCamera()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-100 border border-slate-200 text-xs font-semibold text-[#0B2545] hover:border-[#0D9488] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => explorerViewerRef.current?.zoomBy(0.85)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-100 border border-slate-200 text-xs font-semibold text-[#0B2545] hover:border-[#0D9488] cursor-pointer"
                      aria-label="Zoom in"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => explorerViewerRef.current?.zoomBy(1.18)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-100 border border-slate-200 text-xs font-semibold text-[#0B2545] hover:border-[#0D9488] cursor-pointer"
                      aria-label="Zoom out"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setBrandDialogOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                        brandDialogOpen
                          ? 'bg-[#0B2545] text-white'
                          : 'bg-slate-100 border border-slate-200 text-[#0B2545] hover:border-[#0D9488]'
                      }`}
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Try Your Brand Name
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsExploded((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#0D9488] text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      {isExploded ? 'Assemble Pack' : 'Explode Pack'}
                    </button>
                  </div>
                </div>

                {brandDialogOpen && (
                  <div className="rounded-md bg-slate-50 border border-[#0D9488] p-3 flex flex-wrap items-center justify-between gap-2">
                    <input
                      type="text"
                      maxLength={28}
                      value={customBrandInput}
                      onChange={(e) => setCustomBrandInput(e.target.value)}
                      placeholder="Type your custom brand name..."
                      className="flex-1 min-w-[200px] rounded bg-white border border-slate-300 px-3 py-1.5 text-sm font-semibold text-[#0B2545] focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                    />
                    <button
                      type="button"
                      onClick={() => setCustomBrandInput('')}
                      className="px-3 py-1.5 rounded bg-white border border-slate-300 text-xs font-semibold text-slate-600 hover:text-[#0B2545] cursor-pointer"
                    >
                      Reset Default
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Technical Spec Card */}
            <div className="lg:col-span-5 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-mono text-xs text-light-secondary">
                    {currentProduct.division}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-[11px]">
                    {currentProduct.market}
                  </span>
                </div>
                <h2 className="font-headline font-semibold text-2xl text-light-on-surface">
                  {currentProduct.name}
                </h2>
                <p className="text-sm font-medium text-light-primary">{currentProduct.generic}</p>

                {currentProduct.photo && (
                  <div
                    className={`rounded-md overflow-hidden border border-light-outline-variant h-44 ${
                      isHdPhoto
                        ? 'bg-clinical-white flex items-center justify-center p-2'
                        : 'bg-light-surface-container-low'
                    }`}
                  >
                    <SafeImage
                      src={currentProduct.photo}
                      alt={currentProduct.name}
                      className={isHdPhoto ? 'w-full h-full object-contain' : 'w-full h-full object-cover'}
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-light-outline-variant">
                  <div>
                    <span className="block font-mono text-[11px] text-light-on-surface-variant">
                      DOSAGE FORM
                    </span>
                    <span className="text-sm font-semibold text-light-on-surface">
                      {currentProduct.form}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] text-light-on-surface-variant">
                      PACK SIZE
                    </span>
                    <span className="text-sm font-semibold text-light-on-surface">
                      {currentProduct.pack}
                    </span>
                  </div>
                </div>
                <p className="text-sm leading-6 text-light-on-surface-variant">
                  {currentProduct.use}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    loadPresetIntoStudio({
                      packType: currentProduct.packType,
                      brand: customBrandInput.trim() || currentProduct.name,
                      generic: currentProduct.generic,
                      pack: currentProduct.pack,
                      primary: currentProduct.primary,
                      accent: currentProduct.accent,
                      layout: currentProduct.layout,
                    })
                  }
                  className="flex-1 px-4 py-3 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-95 cursor-pointer"
                >
                  Customize in Studio
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote(`${explorerBrandLabel} — ${currentProduct.generic} (${currentProduct.pack})`)
                  }
                  className="flex-1 px-4 py-3 rounded bg-cta-amber text-on-cta-amber text-xs font-semibold hover:opacity-95 cursor-pointer"
                >
                  Request Quotation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HD BRANDED PACKAGING PORTFOLIO */}
      <section className="bg-light-surface text-light-on-surface py-16 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-light-secondary tracking-wide">
                STUDIO PACKAGING GALLERY · EXPORT RENDERS
              </span>
              <h2 className="font-headline font-semibold text-3xl text-light-on-surface text-balance">
                Branded Export Portfolio Showcase
              </h2>
            </div>
            <p className="text-sm text-light-on-surface-variant max-w-md">
              Select any studio render below to inspect the live 3D packaging model in the explorer above.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {HD_PORTFOLIO_ITEMS.map((item) => (
              <article
                key={item.id}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between h-full hover:border-clinical-teal transition-colors"
              >
                <div className="bg-clinical-white p-4 h-52 flex items-center justify-center border-b border-light-outline-variant">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-contain"
                    fallbackLabel={item.title}
                  />
                </div>
                <div className="p-4 flex flex-col justify-between gap-3 flex-1">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[11px] text-light-secondary">{item.badge}</span>
                    <h3 className="text-base font-semibold text-light-on-surface">{item.title}</h3>
                    <p className="text-xs font-medium text-light-primary">{item.subtitle}</p>
                    <p className="text-xs leading-5 text-light-on-surface-variant mt-1">
                      {item.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => inspectInExplorer(item.id)}
                    className="w-full py-2 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-95 cursor-pointer"
                  >
                    Inspect 3D Model
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRIVATE LABEL 3D STUDIO */}
      <section id="private-label-studio" ref={studioSectionRef} className="bg-midnight-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-3xl">
            <span className="font-mono text-xs text-dark-secondary tracking-wide">
              PRIVATE LABEL 3D PACKAGING STUDIO
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-dark-on-surface text-balance">
              Design, Brand &amp; Save Your Custom Pack
            </h2>
            <p className="text-lg text-dark-on-surface-variant">
              Configure pack architecture, custom brand name, regulatory language, layout style,
              and colorway—changes update the 3D carton and vessel artwork instantaneously.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Controls Form */}
            <div className="lg:col-span-5 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-6 flex flex-col gap-4">
              <div>
                <label htmlFor="st-pack-type" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                  Pack Architecture
                </label>
                <select
                  id="st-pack-type"
                  value={stPackType}
                  onChange={(e) => setStPackType(e.target.value as PackType)}
                  className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                >
                  {PACK_ARCHITECTURE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="st-brand" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                    Brand Name
                  </label>
                  <input
                    id="st-brand"
                    type="text"
                    maxLength={28}
                    value={stBrand}
                    onChange={(e) => setStBrand(e.target.value)}
                    className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm font-semibold text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </div>
                <div>
                  <label htmlFor="st-packsize" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                    Pack Size
                  </label>
                  <input
                    id="st-packsize"
                    type="text"
                    maxLength={28}
                    value={stPackSize}
                    onChange={(e) => setStPackSize(e.target.value)}
                    className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="st-generic" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                  Generic Composition &amp; Strength
                </label>
                <input
                  id="st-generic"
                  type="text"
                  maxLength={68}
                  value={stGeneric}
                  onChange={(e) => setStGeneric(e.target.value)}
                  className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="st-layout" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                    Label Layout Style
                  </label>
                  <select
                    id="st-layout"
                    value={stLayout}
                    onChange={(e) => setStLayout(e.target.value as LabelLayout)}
                    className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  >
                    {LAYOUT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="st-lang" className="block text-xs font-semibold text-light-on-surface-variant mb-1">
                    Regulatory Language
                  </label>
                  <select
                    id="st-lang"
                    value={stLang}
                    onChange={(e) => setStLang(e.target.value)}
                    className="w-full rounded border border-light-outline-variant px-3 py-2 text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  >
                    <option value="EN / FR">EN / FR (West Africa)</option>
                    <option value="ENGLISH">English (Global)</option>
                    <option value="ES / EN">ES / EN (LATAM)</option>
                    <option value="PT / EN">PT / EN (Lusophone)</option>
                    <option value="RU / EN">RU / EN (CIS)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-light-on-surface-variant">Brand Colorway</span>
                  <span className="font-mono text-light-primary">{stPaletteLabel}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {STUDIO_COLORWAYS.map((pal) => {
                    const active = stPrimary === pal.primary && stAccent === pal.accent;
                    return (
                      <button
                        key={pal.label}
                        type="button"
                        onClick={() => {
                          setStPrimary(pal.primary);
                          setStAccent(pal.accent);
                          setStPaletteLabel(pal.label);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'border-2 border-light-primary bg-light-primary text-light-on-primary'
                            : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/60"
                          style={{ backgroundColor: pal.primary }}
                        />
                        <span>{pal.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleSaveDesign}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-95 cursor-pointer"
                >
                  <BookmarkPlus className="w-4 h-4" /> Save Design to Showcase
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote(
                      `Private Label Studio Design: ${stBrand} (${stGeneric} · ${stPackSize} · ${stLang})`
                    )
                  }
                  className="flex-1 py-3 px-4 rounded bg-cta-amber text-on-cta-amber text-xs font-semibold hover:opacity-95 cursor-pointer"
                >
                  Quote This Pack
                </button>
              </div>

              {saveFeedback && (
                <div className="p-3 rounded bg-light-secondary-container text-light-on-secondary-container text-xs font-semibold">
                  {saveFeedback}
                </div>
              )}
            </div>

            {/* Live Studio 3D Stage */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/80 shadow-md p-5 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-mono text-xs font-medium text-[#0B2545]">
                  Live studio preview · Drag to orbit
                </span>
                <span className="px-3 py-1 rounded bg-[#0B2545] font-mono text-xs text-white">
                  {stBrand || 'BRAND NAME'} · {stPackSize || '10 x 10'}
                </span>
              </div>

              <Pack3DViewer
                packType={stPackType}
                brand={stBrand || 'BRAND NAME'}
                generic={stGeneric || 'Composition'}
                pack={stPackSize || '10 x 10'}
                primary={stPrimary}
                accent={stAccent}
                layout={stLayout}
                lang={stLang}
                initialZ={4.8}
                className="w-full h-[380px] sm:h-[430px] border border-slate-200/70"
                ariaLabel={`Live 3D studio preview of ${stBrand}`}
              />
            </div>
          </div>

          {/* Saved Designs Concept Strip */}
          <div className="pt-8 border-t border-dark-outline-variant flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <h3 className="font-headline font-semibold text-xl text-dark-on-surface">
                Saved &amp; Featured Private Label Concepts
              </h3>
              <span className="px-3 py-1 rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-mono text-xs">
                {customDesigns.length + 3} Designs
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {customDesigns.map((d) => (
                <article
                  key={d.id}
                  className="rounded-md bg-light-surface-container-lowest text-light-on-surface border-2 border-clinical-teal p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-[10px]">
                        {d.lang}
                      </span>
                      <span
                        className="w-4 h-4 rounded-full border border-light-outline-variant"
                        style={{ backgroundColor: d.primary }}
                      />
                    </div>
                    <h4 className="text-base font-semibold text-light-on-surface">{d.brand}</h4>
                    <p className="text-xs text-light-on-surface-variant">
                      {d.generic} · {d.pack}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      loadPresetIntoStudio({
                        packType: d.packType,
                        brand: d.brand,
                        generic: d.generic,
                        pack: d.pack,
                        primary: d.primary,
                        accent: d.accent,
                        layout: d.layout,
                      })
                    }
                    className="w-full py-2 rounded border border-light-outline-variant text-xs font-semibold text-light-primary hover:bg-light-surface-container-low cursor-pointer"
                  >
                    Preview in 3D Studio
                  </button>
                </article>
              ))}

              {[
                {
                  brand: 'TELMI-ASPIRIN 40',
                  generic: 'Telmisartan Tablets USP 40 mg',
                  pack: '15 x 2 Alu-Alu Blister',
                  packType: 'carton-blister' as PackType,
                  primary: '#113B7A',
                  accent: '#00A83E',
                  layout: 'clinical-band' as LabelLayout,
                  tag: 'FEATURED · ASEAN',
                },
                {
                  brand: 'ARTESPIN 60',
                  generic: 'Artesunate 60 mg Injection',
                  pack: '1 Vial + 2 Ampoules Solvent',
                  packType: 'vial-carton' as PackType,
                  primary: '#5B2168',
                  accent: '#113B7A',
                  layout: 'clinical-band' as LabelLayout,
                  tag: 'FEATURED · IM/IV',
                },
                {
                  brand: 'ORCY 500MG',
                  generic: 'Vitamin-C 500 mg Chewable Tablets',
                  pack: '10 x 10 Tablets',
                  packType: 'gummies-jar' as PackType,
                  primary: '#F59E0B',
                  accent: '#EA580C',
                  layout: 'diagonal-split' as LabelLayout,
                  tag: 'FEATURED · NUTRA',
                },
              ].map((preset) => (
                <article
                  key={preset.brand}
                  className="rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-mono text-[10px]">
                        {preset.tag}
                      </span>
                      <span
                        className="w-4 h-4 rounded-full border border-light-outline-variant"
                        style={{ backgroundColor: preset.primary }}
                      />
                    </div>
                    <h4 className="text-base font-semibold text-light-on-surface">{preset.brand}</h4>
                    <p className="text-xs text-light-on-surface-variant">
                      {preset.generic} · {preset.pack}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => loadPresetIntoStudio(preset)}
                    className="w-full py-2 rounded border border-light-outline-variant text-xs font-semibold text-light-primary hover:bg-light-surface-container-low cursor-pointer"
                  >
                    Preview in 3D Studio
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
