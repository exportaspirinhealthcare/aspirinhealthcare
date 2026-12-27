import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Factory,
  FileCheck2,
  FlaskConical,
  ShieldCheck,
  Thermometer,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import {
  BATCH_RELEASE_GATES,
  CERTIFICATIONS,
  FACILITY_ZONES,
  REGULATORY_AUTHORITIES,
} from '../data/company';
import { RouteId } from '../types';

interface QualityGmpPageProps {
  onOpenQuote: (scope: string) => void;
  onNavigate: (route: RouteId) => void;
}

const COMPLIANCE_KPIS = [
  { value: '100%', label: 'COA & batch traceability' },
  { value: 'Zone IVb', label: '40°C / 75% RH accelerated' },
  { value: 'M1–M5', label: 'CTD / ACTD registration ready' },
  { value: '38+', label: 'MoH & tender markets' },
];

function renderCertIcon(icon: string, className: string) {
  const props = { className, strokeWidth: 1.5, 'aria-hidden': true as const };
  switch (icon) {
    case 'verified':
      return <BadgeCheck {...props} />;
    case 'health':
      return <ShieldCheck {...props} />;
    case 'factory':
      return <Factory {...props} />;
    case 'file':
      return <FileCheck2 {...props} />;
    case 'thermostat':
      return <Thermometer {...props} />;
    case 'flask':
    default:
      return <FlaskConical {...props} />;
  }
}

export function QualityGmpPage({ onOpenQuote, onNavigate }: QualityGmpPageProps) {
  const [activeZoneKey, setActiveZoneKey] = useState<string>(FACILITY_ZONES[0].key);

  const activeZone =
    FACILITY_ZONES.find((zone) => zone.key === activeZoneKey) || FACILITY_ZONES[0];

  return (
    <div className="bg-midnight-navy text-dark-on-surface">
      {/* HERO */}
      <section className="bg-midnight-navy text-dark-on-surface border-b border-dark-on-surface/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-xs font-medium text-dark-secondary">
              Quality &amp; GMP · Audit readiness
            </span>
            <h1 className="font-display font-medium text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-dark-on-surface text-balance">
              Compliant manufacturing &amp; global quality assurance
            </h1>
            <p className="text-sm sm:text-base leading-6 text-dark-on-surface-variant max-w-[60ch]">
              Every oral solid, sterile injectable, LVP infusion, nutraceutical, and orthopedic
              implant is manufactured inside certified cleanrooms with ICH Zone IVb stability data,
              signed Certificates of Analysis, and country-specific MoH registration support.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuote('Request GMP Certificates & Site Master File')}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-[filter,transform] duration-150 cursor-pointer"
              >
                <span>Request GMP &amp; SMF pack</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-dark-on-surface/15 text-dark-on-surface text-sm font-medium hover:bg-dark-surface-container-low transition-colors duration-150 cursor-pointer"
              >
                <span>Browse certified formulations</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-6 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-dark-on-surface/10 lg:pl-8">
            {COMPLIANCE_KPIS.map((kpi) => (
              <div key={kpi.value} className="flex flex-col gap-1">
                <span className="font-display font-medium text-2xl sm:text-[28px] leading-none text-dark-on-surface tabular-nums">
                  {kpi.value}
                </span>
                <span className="text-xs text-dark-on-surface-variant leading-snug">
                  {kpi.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS & REGULATORY AUTHORITIES */}
      <section className="bg-clinical-white text-light-on-surface py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="text-xs font-medium text-light-secondary">
                  Compliance framework
                </span>
                <h2 className="font-headline font-medium text-2xl sm:text-3xl text-light-on-surface mt-1.5">
                  International certifications &amp; audit readiness
                </h2>
                <p className="text-sm sm:text-[15px] text-light-on-surface-variant mt-2 leading-6">
                  Legal, technical, and pharmacopoeial documentation maintained for ministry
                  tenders, hospital procurement, and private-label launches.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote('Request COPP, FSC & GMP Certificate Copy')}
                className="self-start md:self-auto px-4 h-10 rounded-lg border border-light-on-surface/15 text-light-on-surface text-xs sm:text-sm font-medium hover:bg-light-surface transition-colors cursor-pointer whitespace-nowrap"
              >
                Request certificate copies
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 pt-6 border-t border-light-on-surface/10">
              {CERTIFICATIONS.map((cert) => (
                <article key={cert.title} className="flex flex-col gap-3">
                  <div className="flex items-center gap-2.5 text-light-on-surface-variant">
                    {renderCertIcon(cert.icon, 'w-4 h-4 shrink-0')}
                    <span className="text-xs font-medium text-light-secondary">{cert.tag}</span>
                  </div>
                  <h3 className="font-headline font-medium text-lg text-light-on-surface">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-light-on-surface-variant leading-6">{cert.desc}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="border-t border-light-on-surface/10 pt-14 flex flex-col gap-8">
            <div className="max-w-3xl">
              <span className="text-xs font-medium text-light-secondary">
                Ministry &amp; inspectorate alignment
              </span>
              <h2 className="font-headline font-medium text-2xl sm:text-3xl text-light-on-surface mt-1.5">
                Global &amp; national regulatory authorities
              </h2>
              <p className="text-sm sm:text-[15px] text-light-on-surface-variant mt-2 leading-6">
                Our manufacturing sites and dossier workflows support GMP inspections, product
                registrations, and renewals across Africa, ASEAN, LATAM, and international agencies.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {REGULATORY_AUTHORITIES.map((auth) => (
                <article
                  key={auth.name}
                  className="rounded-2xl border border-light-on-surface/10 bg-light-surface-container-lowest p-4 flex flex-col gap-3 hover:border-light-on-surface/25 transition-colors"
                >
                  <div className="w-full h-24 rounded-lg border border-light-on-surface/8 bg-clinical-white p-3 flex items-center justify-center overflow-hidden">
                    <SafeImage
                      src={auth.logo}
                      alt={auth.alt}
                      className="h-full w-full object-contain"
                      fallbackLabel={auth.tag}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-light-secondary font-medium">{auth.tag}</span>
                    <h3 className="font-headline font-medium text-sm text-light-on-surface leading-snug">
                      {auth.name}
                    </h3>
                    <p className="text-xs text-light-on-surface-variant leading-5">{auth.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VIRTUAL FACILITY INSPECTION */}
      <section className="bg-midnight-navy text-dark-on-surface py-16 lg:py-24 border-y border-dark-on-surface/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-medium text-dark-secondary">
                Cleanroom &amp; laboratory tour
              </span>
              <h2 className="font-headline font-medium text-2xl sm:text-3xl text-dark-on-surface mt-1.5">
                Virtual facility inspection
              </h2>
            </div>
            <p className="text-sm text-dark-on-surface-variant max-w-md leading-6">
              Inspect key manufacturing, analytical QC, stability, and microbiology suites prior to
              scheduling an on-site or virtual QA audit.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Facility inspection zones"
          >
            {FACILITY_ZONES.map((zone) => {
              const isSelected = zone.key === activeZone.key;
              return (
                <button
                  key={zone.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveZoneKey(zone.key)}
                  className={`px-3.5 h-9 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-dark-on-surface text-midnight-navy'
                      : 'bg-dark-surface-container-low text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {zone.label}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-dark-surface-container-low border border-dark-on-surface/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 bg-dark-surface-container-lowest min-h-[280px] sm:min-h-[380px]">
              <SafeImage
                src={activeZone.img}
                alt={activeZone.title}
                className="w-full h-full object-cover min-h-[280px] sm:min-h-[380px]"
                fallbackLabel={activeZone.label}
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-medium text-dark-secondary">
                  {activeZone.eyebrow}
                </span>
                <h3 className="font-headline font-medium text-xl sm:text-2xl text-dark-on-surface">
                  {activeZone.title}
                </h3>
                <p className="text-sm leading-6 text-dark-on-surface-variant">{activeZone.desc}</p>

                <ul className="flex flex-col gap-2.5 pt-2">
                  {activeZone.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5 text-sm text-dark-on-surface">
                      <CheckCircle2
                        className="w-4 h-4 text-dark-secondary shrink-0 mt-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-dark-on-surface/10">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote(`Schedule QA Audit — ${activeZone.label} (${activeZone.title})`)
                  }
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-cta-amber text-on-cta-amber text-sm font-medium hover:brightness-95 cursor-pointer"
                >
                  <span>Schedule QA audit</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-GATE BATCH RELEASE PROTOCOL */}
      <section className="bg-clinical-white text-light-on-surface py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="max-w-2xl">
            <span className="text-xs font-medium text-light-secondary">
              Quality assurance workflow
            </span>
            <h2 className="font-headline font-medium text-2xl sm:text-3xl text-light-on-surface mt-1.5">
              5-gate batch release protocol
            </h2>
            <p className="text-sm sm:text-[15px] text-light-on-surface-variant mt-2 leading-6">
              Every commercial lot clears five independent QC and QA checkpoints prior to container
              sealing and export dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-6 border-t border-light-on-surface/10">
            {BATCH_RELEASE_GATES.map((item, idx) => (
              <div key={item.gate} className="flex flex-col gap-2">
                <span className="font-mono text-xs text-light-secondary tabular-nums">
                  0{idx + 1} · {item.gate}
                </span>
                <h3 className="font-headline font-medium text-base text-light-on-surface">
                  {item.title}
                </h3>
                <p className="text-sm text-light-on-surface-variant leading-6">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
