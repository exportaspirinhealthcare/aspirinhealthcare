import { useState, MouseEvent } from 'react';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Factory,
  FlaskConical,
  FolderCheck,
  Globe,
  Handshake,
  PlaneTakeoff,
  PlayCircle,
  Plus,
  Receipt,
  ShieldCheck,
  Ship,
} from 'lucide-react';
import { PartnerFeedbackSection } from '../components/PartnerFeedbackSection';
import { SafeImage } from '../components/SafeImage';
import { FACILITY_IMAGES, HERO_SPECIMENS, WORLD_MAP_WHITE_URL } from '../data/assets';
import {
  ALL_DOSAGE_TAGS,
  EXPORT_REGIONS,
  JOURNEY_STAGES,
  UI_TRANSLATIONS,
} from '../data/company';
import { ANTIMALARIAL_FAQS, FLAGSHIP_ANTIMALARIAL_PRODUCTS } from '../data/flagshipSeo';
import { LanguageCode } from '../types';

interface HomePageProps {
  language: LanguageCode;
  onOpenQuote: (scope: string) => void;
  onEditInStudio?: (productId: string) => void;
}

const HERO_PACK_OPTIONS = [
  {
    key: 'vial' as const,
    btnLabel: 'Vials',
    alt: 'Ceftazidime + Avibactam 2.5gm, Aztreonam 1gm, Artesunate 120mg & Heparin 25,000 IU Vials',
    src: HERO_SPECIMENS.vial,
  },
  {
    key: 'ampoule' as const,
    btnLabel: 'Ampoule',
    alt: 'Sterile Ampoule (2 mL)',
    src: HERO_SPECIMENS.ampoule,
  },
  {
    key: 'ivbag' as const,
    btnLabel: 'LVP products',
    alt: 'Human Albumin 20% 100mL (Glass), Sodium Chloride 0.9% (Nipple Head) & Metronidazole 100mL (Euro Head)',
    src: HERO_SPECIMENS.ivbag,
  },
  {
    key: 'blister' as const,
    btnLabel: 'Tablet packs',
    alt: 'Artemether + Lumefantrine Tablets 20/120mg (1x24) & 80/480mg (1x6)',
    src: HERO_SPECIMENS.blister,
  },
  {
    key: 'ortho' as const,
    btnLabel: 'Ortho implants',
    alt: 'Titanium Orthopedic Implants Surgical Set',
    src: HERO_SPECIMENS.ortho,
  },
];

function StageIcon({ icon, className }: { icon: string; className: string }) {
  const props = { className, strokeWidth: 1.5, 'aria-hidden': true as const };
  switch (icon) {
    case 'checklist':
      return <ClipboardList {...props} />;
    case 'quote':
      return <Receipt {...props} />;
    case 'handshake':
      return <Handshake {...props} />;
    case 'folder':
      return <FolderCheck {...props} />;
    case 'factory':
      return <Factory {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    default:
      return <Globe {...props} />;
  }
}

export function HomePage({ language, onOpenQuote, onEditInStudio }: HomePageProps) {
  const t = UI_TRANSLATIONS[language];

  const [heroPackKey, setHeroPackKey] = useState<'vial' | 'ampoule' | 'ivbag' | 'blister' | 'ortho'>('vial');
  const [heroTransform, setHeroTransform] = useState('perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)');

  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeRegionKey, setActiveRegionKey] = useState<(typeof EXPORT_REGIONS)[number]['key']>('africa');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [wizMarket, setWizMarket] = useState('Africa');
  const [wizCategory, setWizCategory] = useState('Injectables (LVP / SVP)');
  const [wizBrand, setWizBrand] = useState('full-one-window');

  const [facilityZone, setFacilityZone] = useState<'cleanroom' | 'qclab'>('cleanroom');
  const [activeHotspot, setActiveHotspot] = useState<'isolator' | 'qc'>('isolator');

  const currentHero = HERO_PACK_OPTIONS.find((p) => p.key === heroPackKey) || HERO_PACK_OPTIONS[0];
  const currentStage = JOURNEY_STAGES[activeStageIdx];
  const currentRegion = EXPORT_REGIONS.find((r) => r.key === activeRegionKey) || EXPORT_REGIONS[0];

  const handleHeroMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroTransform(`perspective(900px) rotateY(${(nx * 6).toFixed(2)}deg) rotateX(${(-ny * 6).toFixed(2)}deg) scale(1.02)`);
  };

  const handleHeroLeave = () => {
    setHeroTransform('perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)');
  };

  let wizTitle = 'Full one-window CDMO & registration';
  let wizDesc = `End-to-end custom ${wizCategory} formulation, private-label packaging artwork, CTD dossier compilation, and certified GMP supply for ${wizMarket}.`;
  if (wizBrand === 'private-label') {
    wizTitle = 'Private label manufacturing & artwork';
    wizDesc = `Custom-branded ${wizCategory} cartons, vials, and blister packs manufactured to your specification for ${wizMarket}.`;
  } else if (wizBrand === 'brand-registered') {
    wizTitle = 'Private label supply (pre-registered)';
    wizDesc = `Direct private-label ${wizCategory} manufacturing under your brand with fast-track production and export dispatch for ${wizMarket}, with no new MoH dossier needed.`;
  } else if (wizBrand === 'finished-supply') {
    wizTitle = 'Finished product tender & distributor supply';
    wizDesc = `Ready-to-ship certified GMP ${wizCategory} portfolio with supporting registration dossiers for ${wizMarket}.`;
  }

  const handleSelectFacilityZone = (zone: 'cleanroom' | 'qclab') => {
    setFacilityZone(zone);
    setActiveHotspot(zone === 'cleanroom' ? 'isolator' : 'qc');
  };

  return (
    <div id="top" className="min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative bg-midnight-navy py-14 sm:py-20 lg:py-24 overflow-hidden border-b border-dark-on-surface/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6 z-10">
            <h1 className="font-display font-medium text-[clamp(2.25rem,4.1vw,3.5rem)] leading-[1.08] tracking-[-0.025em] text-dark-on-surface text-balance">
              {t.heroHeadline}
            </h1>

            <p className="text-base sm:text-[17px] leading-7 text-dark-on-surface-variant max-w-[54ch]">
              You bring the market and the brand. Aspirin Healthcare handles formulation to your
              specification, private-label artwork, registration-ready CTD dossiers, and certified
              GMP manufacturing for export across Africa, LATAM, South East Asia, and CIS.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenQuote('Private Label & CDMO Project')}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-[filter,transform] duration-150 ease-ui cursor-pointer"
              >
                <span>{t.heroCtaPrimary}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <a
                href="#one-window-journey"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg border border-dark-on-surface/15 text-dark-on-surface text-sm font-medium hover:bg-dark-surface-container-low transition-colors duration-150 ease-ui"
              >
                <PlayCircle className="w-4 h-4 text-dark-on-surface-variant" strokeWidth={1.5} aria-hidden="true" />
                <span>{t.heroCtaSecondary}</span>
              </a>
            </div>

            <div className="pt-6 border-t border-dark-on-surface/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <span className="block text-xs font-medium text-dark-on-surface">Injectables</span>
                <span className="text-xs text-dark-on-surface-variant mt-0.5 block">LVP &amp; SVP (dry / liquid)</span>
              </div>
              <div>
                <span className="block text-xs font-medium text-dark-on-surface">Oral &amp; hormonal</span>
                <span className="text-xs text-dark-on-surface-variant mt-0.5 block">Solids, liquids, steroids</span>
              </div>
              <div>
                <span className="block text-xs font-medium text-dark-on-surface">Specialty</span>
                <span className="text-xs text-dark-on-surface-variant mt-0.5 block">Nutraceuticals &amp; ortho</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div
              onMouseMove={handleHeroMove}
              onMouseLeave={handleHeroLeave}
              className="relative rounded-2xl bg-dark-surface-container-lowest border border-dark-on-surface/10 overflow-hidden min-h-[400px] sm:min-h-[460px] flex flex-col justify-end p-2"
            >
              <img
                src={currentHero.src}
                alt={currentHero.alt}
                referrerPolicy="no-referrer"
                style={{ transform: heroTransform }}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-200 ease-ui pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-navy/80 via-transparent to-transparent pointer-events-none" />

              <div className="relative z-10 mt-auto">
                <div
                  className="p-2 rounded-lg bg-midnight-navy/90 backdrop-blur-md border border-dark-on-surface/10 flex flex-wrap items-center gap-1"
                  role="tablist"
                  aria-label="Dosage form preview"
                >
                  {HERO_PACK_OPTIONS.map((opt) => {
                    const active = opt.key === heroPackKey;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setHeroPackKey(opt.key)}
                        className={`px-3 h-8 rounded-md text-xs font-medium transition-colors duration-150 ease-ui whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-dark-on-surface text-midnight-navy'
                            : 'text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-low'
                        }`}
                      >
                        {opt.btnLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="bg-light-surface text-light-on-surface py-10 border-b border-light-on-surface/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-0 md:divide-x divide-light-on-surface/10 items-center">
          <div className="md:pr-6 flex flex-col gap-1">
            <span className="font-headline font-medium text-2xl sm:text-[28px] leading-none text-light-on-surface tabular-nums">
              9+ years
            </span>
            <span className="text-xs text-light-on-surface-variant">Pharma export experience</span>
          </div>
          <div className="md:px-6 flex flex-col gap-1">
            <span className="font-headline font-medium text-2xl sm:text-[28px] leading-none text-light-on-surface tabular-nums">
              38+ countries
            </span>
            <span className="text-xs text-light-on-surface-variant">Active MoH &amp; private trade</span>
          </div>
          <div className="md:px-6 flex flex-col gap-1">
            <span className="font-headline font-medium text-2xl sm:text-[28px] leading-none text-light-on-surface tabular-nums">
              570+ SKUs
            </span>
            <span className="text-xs text-light-on-surface-variant">Finished formulations</span>
          </div>
          <div className="md:px-6 flex flex-col gap-1">
            <span className="font-headline font-medium text-2xl sm:text-[28px] leading-none text-light-on-surface tabular-nums">
              12 lines
            </span>
            <span className="text-xs text-light-on-surface-variant">Injectables to surgicals</span>
          </div>
          <div className="col-span-2 md:col-span-1 md:pl-6 flex flex-col gap-1">
            <span className="text-xs font-medium text-light-secondary">Quality standards</span>
            <span className="text-sm font-medium text-light-on-surface">
              EU GMP, PIC/S &amp; WHO-GMP
            </span>
          </div>
        </div>
      </section>

      {/* 2B. FLAGSHIP HIGH-MOVING ANTIMALARIALS (SEO SHOWCASE) */}
      <section
        id="flagship-artemether-lumefantrine"
        aria-labelledby="flagship-al-heading"
        className="bg-clinical-white text-light-on-surface py-16 lg:py-24 border-b border-light-on-surface/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl flex flex-col gap-3">
              <span className="text-xs font-medium text-light-secondary">
                High-moving flagship antimalarials · Direct manufacturer supply
              </span>
              <h2
                id="flagship-al-heading"
                className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em] text-light-on-surface text-balance"
              >
                Artemether 20mg + Lumefantrine 120mg &amp; Artemether 80mg + Lumefantrine 480mg Tablets
              </h2>
              <p className="text-sm sm:text-[15px] text-light-on-surface-variant leading-6 max-w-[66ch]">
                Our highest-velocity WHO-GMP antimalarial formulations for Ministry of Health tenders,
                national distributors, and private-label brands seeking{' '}
                <strong className="font-medium text-light-on-surface">best factory price</strong>,{' '}
                <strong className="font-medium text-light-on-surface">certified quality</strong>, and{' '}
                <strong className="font-medium text-light-on-surface">prompt global delivery</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenQuote(
                  'Artemether 20mg + Lumefantrine 120mg & 80mg + 480mg — Best Price & Prompt Delivery'
                )
              }
              className="self-start lg:self-auto inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-[filter,transform] duration-150 whitespace-nowrap cursor-pointer"
            >
              <span>Get best price quote</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* 3-Column Editorial Value Strip (no card clutter) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 py-6 border-y border-light-on-surface/10">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">01</span>
              <h3 className="font-headline font-medium text-base text-light-on-surface">
                Best competitive price
              </h3>
              <p className="text-sm text-light-on-surface-variant leading-6">
                Direct factory FOB &amp; CIF Sea/Air pricing structured for bulk tenders, repeat
                imports, and fast-turning retail channels.
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">02</span>
              <h3 className="font-headline font-medium text-base text-light-on-surface">
                Verified WHO-GMP quality
              </h3>
              <p className="text-sm text-light-on-surface-variant leading-6">
                HPLC-verified assay, ICH Zone IVb tropical stability, signed COA, COPP, FSC, and
                complete CTD / ACTD Modules 1–5 dossiers.
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">03</span>
              <h3 className="font-headline font-medium text-base text-light-on-surface">
                Prompt global delivery
              </h3>
              <p className="text-sm text-light-on-surface-variant leading-6">
                Priority production scheduling for both flagship strengths with fast sea-container
                and air-cargo dispatch across 38+ countries.
              </p>
            </div>
          </div>

          {/* Side-by-Side Product Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {FLAGSHIP_ANTIMALARIAL_PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="rounded-2xl border border-light-on-surface/10 bg-light-surface-container-lowest overflow-hidden flex flex-col justify-between shadow-[0_1px_2px_rgba(11,28,48,0.04)]"
              >
                <div>
                  <div className="p-2 pb-0">
                    <div className="h-64 bg-light-surface rounded-lg overflow-hidden">
                      <SafeImage
                        src={product.image}
                        alt={product.alt}
                        className="w-full h-full object-cover"
                        fallbackLabel={product.name}
                      />
                    </div>
                  </div>

                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-light-on-surface-variant">
                      <span className="font-mono text-light-primary tabular-nums">{product.sku}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.shortCode}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-light-secondary font-medium">{product.packSummary}</span>
                    </div>

                    <div>
                      <h3 className="font-headline font-medium text-xl text-light-on-surface">
                        {product.name}
                      </h3>
                      <p className="text-sm text-light-on-surface-variant leading-6 mt-2">
                        {product.description}
                      </p>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-light-on-surface"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(product.quoteScope)}
                    className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-[filter,transform] duration-150 cursor-pointer"
                  >
                    <span>Request best price</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  {onEditInStudio && (
                    <button
                      type="button"
                      onClick={() => onEditInStudio(product.studioId)}
                      className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg border border-light-on-surface/15 text-light-on-surface text-sm font-medium hover:bg-light-surface transition-colors duration-150 cursor-pointer"
                    >
                      <Box className="w-4 h-4 text-light-on-surface-variant" strokeWidth={1.5} aria-hidden="true" />
                      <span>Preview 3D pack</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* SEO FAQ Accordion matching JSON-LD FAQPage */}
          <div className="pt-8 border-t border-light-on-surface/10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 flex flex-col gap-2">
              <span className="text-xs font-medium text-light-secondary">
                Buyer &amp; tender FAQ
              </span>
              <h3 className="font-headline font-medium text-2xl text-light-on-surface text-balance">
                Artemether + Lumefantrine supply details
              </h3>
              <p className="text-sm text-light-on-surface-variant leading-6">
                Key pricing, dossier, and pack-configuration answers for AL 20/120 mg and AL 80/480 mg procurement.
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-light-on-surface/10 border-t border-b border-light-on-surface/10">
              {ANTIMALARIAL_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left font-medium text-sm sm:text-[15px] text-light-on-surface hover:text-light-primary transition-colors duration-150 cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-light-on-surface-variant shrink-0 transition-transform duration-200 ease-ui ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="text-sm text-light-on-surface-variant leading-6 mt-2.5 pr-8 max-w-[68ch]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. 7-STAGE BUSINESS MODEL */}
      <section
        id="one-window-journey"
        className="bg-midnight-navy text-dark-on-surface py-20 lg:py-24 border-b border-dark-on-surface/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-medium text-dark-secondary">
                Core process · Idea to port
              </span>
              <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em] text-dark-on-surface text-balance">
                The business model
              </h2>
              <p className="text-base text-dark-on-surface-variant leading-6">
                Follow our 7-stage partnership workflow from portfolio selection and FOB/CIF pricing
                to MoH registration, batch release, and port delivery.
              </p>
            </div>
            <div className="flex items-baseline gap-2 shrink-0">
              <span className="text-xs text-dark-on-surface-variant">Stage</span>
              <span className="font-mono font-medium text-2xl text-dark-on-surface tabular-nums">
                0{activeStageIdx + 1} / 07
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-2xl bg-dark-surface-container-lowest border border-dark-on-surface/10 p-2 flex flex-col gap-3">
                <div className="relative rounded-lg bg-dark-surface-container-low h-[360px] overflow-hidden">
                  <SafeImage
                    src={currentStage.image}
                    alt={currentStage.alt}
                    className="w-full h-full object-cover"
                    fallbackLabel={currentStage.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-navy/90 via-midnight-navy/25 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-xs text-dark-secondary font-medium">
                      <span>{currentStage.badge}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-dark-on-surface-variant">{currentStage.status}</span>
                    </div>
                    <p className="text-sm leading-6 text-dark-on-surface">{currentStage.description}</p>
                  </div>
                </div>

                <div className="px-2 pb-2 grid grid-cols-7 gap-1.5" role="tablist" aria-label="Business model stage selector">
                  {JOURNEY_STAGES.map((stage, idx) => (
                    <button
                      key={stage.code}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeStageIdx}
                      onClick={() => setActiveStageIdx(idx)}
                      aria-label={`Stage ${idx + 1} ${stage.title}`}
                      className={`h-1.5 rounded-sm transition-colors duration-150 cursor-pointer ${
                        idx === activeStageIdx
                          ? 'bg-clinical-teal'
                          : 'bg-dark-on-surface/15 hover:bg-dark-on-surface/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-dark-on-surface/10 border-t border-b border-dark-on-surface/10">
              {JOURNEY_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.code}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`w-full text-left px-4 py-5 transition-colors duration-150 ease-ui cursor-pointer ${
                      isActive
                        ? 'bg-dark-surface-container-low/90'
                        : 'hover:bg-dark-surface-container-low/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <span
                          className={`font-mono text-xs pt-1 tabular-nums shrink-0 ${
                            isActive ? 'text-dark-secondary' : 'text-dark-on-surface-variant/65'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="flex flex-col gap-1">
                          <h3 className="font-headline font-medium text-lg text-dark-on-surface">
                            {stage.title}
                          </h3>
                          <p className="text-sm leading-6 text-dark-on-surface-variant">
                            {stage.description}
                          </p>
                        </div>
                      </div>
                      <StageIcon
                        icon={stage.icon}
                        className={`w-5 h-5 shrink-0 mt-1 ${
                          isActive ? 'text-dark-secondary' : 'text-dark-on-surface-variant/70'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE GLOBAL EXPORT MAP */}
      <section
        id="global-export"
        className="bg-light-surface text-light-on-surface py-20 lg:py-24 border-b border-light-on-surface/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 max-w-2xl mb-10">
            <span className="text-xs font-medium text-light-secondary">
              Global export footprint
            </span>
            <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em] text-light-on-surface text-balance">
              Built for emerging-market procurement
            </h2>
            <p className="text-base text-light-on-surface-variant leading-6">
              Ready with country-specific regulatory documents and GMP compliance across 38+ markets.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 rounded-2xl bg-clinical-white p-5 sm:p-6 border border-light-on-surface/10 flex flex-col justify-between gap-5 shadow-[0_1px_2px_rgba(11,28,48,0.04)]">
              <div className="flex items-center justify-between gap-3 flex-wrap text-xs">
                <span className="text-light-on-surface-variant">
                  Select an export region to preview route &amp; dossier path
                </span>
                <span className="font-medium text-light-secondary">{currentRegion.title}</span>
              </div>

              <div className="relative w-full aspect-[1376/768] rounded-lg overflow-hidden bg-clinical-white border border-light-on-surface/8">
                <SafeImage
                  src={WORLD_MAP_WHITE_URL}
                  alt="Global export footprint map highlighting Aspirin Healthcare markets"
                  className="w-full h-full object-fill block select-none"
                  fallbackLabel="Global Export Network"
                />
                <svg
                  viewBox="0 0 1376 768"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-label={`Export route from India HQ to ${currentRegion.title}`}
                >
                  <path
                    d={`M 916 368 Q ${currentRegion.hub.qx} ${currentRegion.hub.qy} ${currentRegion.hub.x} ${currentRegion.hub.y}`}
                    fill="none"
                    stroke="#006E26"
                    strokeWidth="3"
                    strokeDasharray="6 5"
                    opacity="0.9"
                  />
                  <g transform="translate(916, 368)">
                    <circle r="10" fill="#F59E0B" fillOpacity="0.22" />
                    <circle r="5.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
                  </g>
                  <g
                    style={{
                      transform: `translate(${currentRegion.hub.x}px, ${currentRegion.hub.y}px)`,
                      transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <circle r="16" fill="#00A83E" fillOpacity="0.16" />
                    <path
                      d="M 0 -26 C -8 -26 -15 -20 -15 -11 C -15 -2 0 0 0 0 C 0 0 15 -2 15 -11 C 15 -20 8 -26 0 -26 Z"
                      fill="#006E26"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <circle cx="0" cy="-13" r="4.5" fill="#FFFFFF" />
                  </g>
                </svg>
              </div>

              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Export region selector">
                {EXPORT_REGIONS.map((reg) => {
                  const active = reg.key === activeRegionKey;
                  return (
                    <button
                      key={reg.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveRegionKey(reg.key)}
                      className={`px-3 h-8 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-light-on-surface text-clinical-white'
                          : 'bg-light-surface text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      {reg.tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-clinical-white border border-light-on-surface/10 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_1px_2px_rgba(11,28,48,0.04)]">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between text-xs text-light-secondary font-medium">
                  <span>Regional export profile</span>
                  <PlaneTakeoff className="w-4 h-4 text-light-on-surface-variant" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="font-headline font-medium text-2xl sm:text-[28px] leading-tight text-light-on-surface">
                  {currentRegion.title}
                </h3>
                <p className="text-sm leading-6 text-light-on-surface-variant">
                  {currentRegion.desc}
                </p>

                <div className="pt-4 border-t border-light-on-surface/10 flex flex-col gap-2">
                  <span className="text-xs font-medium text-light-on-surface">
                    Available dosage forms
                  </span>
                  <p className="text-sm leading-6 text-light-on-surface-variant">
                    {ALL_DOSAGE_TAGS.join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-light-on-surface/10 flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-light-on-surface">
                    Supported markets
                  </span>
                  <p className="text-sm leading-6 text-light-on-surface-variant">
                    {currentRegion.countries}
                  </p>
                </div>

                <div className="pt-4 border-t border-light-on-surface/10 flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-light-secondary">
                    Regulatory pathway
                  </span>
                  <p className="text-sm leading-6 text-light-on-surface">{currentRegion.reg}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote(`Regional Export: ${currentRegion.title}`)}
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-[filter,transform] duration-150 cursor-pointer"
              >
                <span>Request quote for {currentRegion.tab}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4B. USP: ALL DOSAGE FORMS UNDER ONE ROOF (Asymmetric editorial layout) */}
      <section
        id="usp-one-roof"
        className="bg-clinical-white text-light-on-surface py-20 lg:py-24 border-b border-light-on-surface/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs font-medium text-light-secondary">
              One-roof consolidation
            </span>
            <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em] text-light-on-surface text-balance">
              Combine your portfolio into one full container
            </h2>
            <p className="text-sm sm:text-[15px] leading-6 text-light-on-surface-variant">
              Instead of managing multiple manufacturers and fragmented shipments, consolidate Oral
              Solids, Oral Liquids, Injectables, Hormonal lines, Nutraceuticals, and Orthopedic
              Implants from Aspirin Healthcare into a single export shipment.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenQuote('Consolidated Full-Container Portfolio Quote')}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-light-on-surface text-clinical-white text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150 cursor-pointer"
              >
                <span>Build consolidated container</span>
                <Ship className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-light-on-surface/10 border-t border-b border-light-on-surface/10">
            <div className="py-6 flex items-start gap-5">
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums pt-1">01</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline font-medium text-lg text-light-on-surface">
                  Multi-dosage portfolio mix
                </h3>
                <p className="text-sm leading-6 text-light-on-surface-variant max-w-[60ch]">
                  Source tablets, capsules, syrups, LVP/SVP injectables, hormonal lines,
                  nutraceuticals, and orthopedic implants under one partner.
                </p>
              </div>
            </div>
            <div className="py-6 flex items-start gap-5">
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums pt-1">02</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline font-medium text-lg text-light-on-surface">
                  Full Container Load (FCL) efficiency
                </h3>
                <p className="text-sm leading-6 text-light-on-surface-variant max-w-[60ch]">
                  Combine multiple SKUs and therapeutic categories into one full container shipment
                  to lower per-unit sea and air freight costs.
                </p>
              </div>
            </div>
            <div className="py-6 flex items-start gap-5">
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums pt-1">03</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline font-medium text-lg text-light-on-surface">
                  Single-window export documentation
                </h3>
                <p className="text-sm leading-6 text-light-on-surface-variant max-w-[60ch]">
                  One consolidated invoice, packing list, COA bundle, and port-ready customs
                  documentation for smooth import clearance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 3-QUESTION SMART SOLUTION WIZARD */}
      <section
        id="solution-wizard"
        className="bg-midnight-navy text-dark-on-surface py-20 lg:py-24 border-b border-dark-on-surface/10"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center flex flex-col items-center gap-2 mb-10">
            <span className="text-xs font-medium text-dark-secondary">
              Procurement matcher · 3 questions
            </span>
            <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em] text-dark-on-surface">
              Find your one-window solution
            </h2>
            <p className="text-base text-dark-on-surface-variant max-w-xl leading-6">
              Answer three quick procurement questions to get a tailored service package and
              pre-filled enquiry brief.
            </p>
          </div>

          <div className="rounded-2xl bg-dark-surface-container-low border border-dark-on-surface/10 p-6 sm:p-8 flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="wiz-market" className="text-xs font-medium text-dark-on-surface-variant">
                  1. Target market
                </label>
                <select
                  id="wiz-market"
                  value={wizMarket}
                  onChange={(e) => setWizMarket(e.target.value)}
                  className="h-10 rounded-lg bg-midnight-navy border border-dark-on-surface/15 text-dark-on-surface text-sm px-3 focus:outline-none focus:ring-2 focus:ring-clinical-teal"
                >
                  <option value="Africa">Africa</option>
                  <option value="LATAM">LATAM / South America</option>
                  <option value="Central America">Central America</option>
                  <option value="South East Asia">South East Asia</option>
                  <option value="CIS">CIS</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="wiz-category" className="text-xs font-medium text-dark-on-surface-variant">
                  2. Product category
                </label>
                <select
                  id="wiz-category"
                  value={wizCategory}
                  onChange={(e) => setWizCategory(e.target.value)}
                  className="h-10 rounded-lg bg-midnight-navy border border-dark-on-surface/15 text-dark-on-surface text-sm px-3 focus:outline-none focus:ring-2 focus:ring-clinical-teal"
                >
                  <option value="Injectables (LVP / SVP)">Injectables (LVP / SVP)</option>
                  <option value="Oral Solids">Oral Solids</option>
                  <option value="Oral Liquids">Oral Liquids</option>
                  <option value="Hormonal">Hormonal</option>
                  <option value="Nutraceuticals">Nutraceuticals</option>
                  <option value="Orthopedic Implants">Orthopedic Implants</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="wiz-brand" className="text-xs font-medium text-dark-on-surface-variant">
                  3. Brand &amp; dossier status
                </label>
                <select
                  id="wiz-brand"
                  value={wizBrand}
                  onChange={(e) => setWizBrand(e.target.value)}
                  className="h-10 rounded-lg bg-midnight-navy border border-dark-on-surface/15 text-dark-on-surface text-sm px-3 focus:outline-none focus:ring-2 focus:ring-clinical-teal"
                >
                  <option value="full-one-window">Need formulation, brand &amp; dossier</option>
                  <option value="private-label">Have spec, need private label pack</option>
                  <option value="finished-supply">Seeking ready finished-product supply</option>
                  <option value="brand-registered">Already registered / no dossier needed</option>
                </select>
              </div>
            </div>

            <div className="pt-6 border-t border-dark-on-surface/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex flex-col gap-1.5 max-w-xl">
                <span className="text-xs font-medium text-dark-secondary">
                  Recommended package
                </span>
                <h3 className="font-headline font-medium text-xl text-dark-on-surface">
                  {wizTitle}
                </h3>
                <p className="text-sm leading-6 text-dark-on-surface-variant">{wizDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote(`${wizTitle} — ${wizCategory} (${wizMarket})`)}
                className="shrink-0 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-[filter,transform] duration-150 cursor-pointer"
              >
                <span>Open pre-filled enquiry</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MANUFACTURING & QUALITY PREVIEW WITH HOTSPOTS */}
      <section id="manufacturing-quality" className="bg-light-surface text-light-on-surface py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-medium text-light-secondary">
                Manufacturing &amp; quality assurance
              </span>
              <h2 className="font-display font-medium text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em] text-light-on-surface text-balance">
                GMP-compliant manufacturing line &amp; QC lab
              </h2>
            </div>
            <div className="inline-flex p-1 rounded-lg bg-light-surface-container-low border border-light-on-surface/10" role="tablist" aria-label="Facility zones">
              <button
                type="button"
                role="tab"
                aria-selected={facilityZone === 'cleanroom'}
                onClick={() => handleSelectFacilityZone('cleanroom')}
                className={`px-3.5 h-9 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer ${
                  facilityZone === 'cleanroom'
                    ? 'bg-clinical-white text-light-on-surface shadow-[0_1px_2px_rgba(11,28,48,0.06)]'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                EU-GMP line
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={facilityZone === 'qclab'}
                onClick={() => handleSelectFacilityZone('qclab')}
                className={`px-3.5 h-9 rounded-md text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer ${
                  facilityZone === 'qclab'
                    ? 'bg-clinical-white text-light-on-surface shadow-[0_1px_2px_rgba(11,28,48,0.06)]'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                QC analytical lab
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-light-on-surface/10 bg-midnight-navy">
              <SafeImage
                src={facilityZone === 'cleanroom' ? FACILITY_IMAGES.tablet : FACILITY_IMAGES.hplc}
                alt={
                  facilityZone === 'cleanroom'
                    ? 'GMP-compliant state-of-the-art pharmaceutical tablet and capsule punching manufacturing line'
                    : 'Pharmaceutical analytical Quality Control laboratory instruments'
                }
                className="w-full h-[380px] sm:h-[420px] lg:h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveHotspot('isolator')}
                style={{ top: '42%', left: '36%' }}
                className={`absolute w-9 h-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cta-amber text-on-cta-amber border-2 border-clinical-white flex items-center justify-center transition-[box-shadow,opacity] duration-150 cursor-pointer ${
                  activeHotspot === 'isolator' ? 'ring-4 ring-cta-amber/40' : 'opacity-90 hover:opacity-100'
                }`}
                aria-label="Inspect EU-GMP Manufacturing Line"
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => setActiveHotspot('qc')}
                style={{ top: '58%', left: '68%' }}
                className={`absolute w-9 h-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-clinical-teal text-on-clinical-teal border-2 border-clinical-white flex items-center justify-center transition-[box-shadow,opacity] duration-150 cursor-pointer ${
                  activeHotspot === 'qc' ? 'ring-4 ring-clinical-teal/40' : 'opacity-90 hover:opacity-100'
                }`}
                aria-label="Inspect Analytical QC Instrumentation"
              >
                <FlaskConical className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="lg:col-span-4 rounded-2xl bg-clinical-white border border-light-on-surface/10 p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_1px_2px_rgba(11,28,48,0.04)]">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-medium text-light-secondary">
                  Facility hotspot details
                </span>
                <h3 className="font-headline font-medium text-xl text-light-on-surface">
                  {activeHotspot === 'isolator'
                    ? 'EU-GMP compatible manufacturing line'
                    : 'HPLC & analytical QC laboratory'}
                </h3>
                <p className="text-sm leading-6 text-light-on-surface-variant">
                  {activeHotspot === 'isolator'
                    ? 'GMP-compliant, EU-GMP compatible rotary tablet punching, capsule filling, and sterile manufacturing lines engineered for precision export batches.'
                    : 'Validated HPLC, GC, UV-Vis spectroscopy, and dissolution instrumentation suites ensuring every exported batch meets pharmacopeial specifications.'}
                </p>
              </div>
              <ul className="flex flex-col gap-2.5 pt-4 border-t border-light-on-surface/10 text-sm text-light-on-surface">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Full batch traceability &amp; COA release</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>ICH Zone IVb stability chambers</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VERIFIED PARTNER FEEDBACK */}
      <PartnerFeedbackSection onOpenQuote={onOpenQuote} surface="white" />
    </div>
  );
}
