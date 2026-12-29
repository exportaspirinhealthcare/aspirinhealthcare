import { LanguageCode, PartnerProfile } from '../types';
import { FACILITY_IMAGES, GMP_LOGOS, STAGE_IMAGES } from './assets';

export const COMPANY_CONTACT = {
  name: 'Aspirin Healthcare',
  address:
    'Office No. 237, 2nd Floor, Fortune Gateway, opp. Central Supermarket, TP 13, Chhani Jakatnaka, Vadodara, Gujarat 390024, India',
  hours: 'MON–SAT · 09:30–18:30 IST',
  phones: [
    { display: '+91 82001 23237', wa: 'https://wa.me/918200123237' },
    { display: '+91 93135 33838', wa: 'https://wa.me/919313533838' },
  ],
  emails: [
    'info@aspirinhealthcare.com',
    'export@aspirinhealthcare.com',
    'harshit@aspirinhealthcare.com',
  ],
  mailtoPrimary: 'mailto:info@aspirinhealthcare.com,export@aspirinhealthcare.com',
};

export const UI_TRANSLATIONS: Record<
  LanguageCode,
  {
    navHome: string;
    navExplorer: string;
    navDashboard: string;
    navQuality: string;
    navCatalog: string;
    navContact: string;
    ctaQuote: string;
    heroHeadline: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
  }
> = {
  en: {
    navHome: 'Home',
    navExplorer: '3D Studio',
    navDashboard: 'Portal',
    navQuality: 'Quality',
    navCatalog: 'Products',
    navContact: 'Contact',
    ctaQuote: 'Request Quote',
    heroHeadline: 'Your partner in private label manufacturing',
    heroCtaPrimary: 'Start private label project',
    heroCtaSecondary: 'Explore business model',
  },
  fr: {
    navHome: 'Accueil',
    navExplorer: 'Studio 3D',
    navDashboard: 'Portail',
    navQuality: 'Qualité',
    navCatalog: 'Produits',
    navContact: 'Contact',
    ctaQuote: 'Demander un devis',
    heroHeadline: 'Votre partenaire en fabrication sous marque privée',
    heroCtaPrimary: 'Lancer votre projet privé',
    heroCtaSecondary: 'Découvrir le modèle',
  },
  es: {
    navHome: 'Inicio',
    navExplorer: 'Estudio 3D',
    navDashboard: 'Portal',
    navQuality: 'Calidad',
    navCatalog: 'Productos',
    navContact: 'Contacto',
    ctaQuote: 'Solicitar cotización',
    heroHeadline: 'Su socio en fabricación de marca privada',
    heroCtaPrimary: 'Iniciar proyecto privado',
    heroCtaSecondary: 'Explorar el modelo',
  },
  pt: {
    navHome: 'Início',
    navExplorer: 'Estúdio 3D',
    navDashboard: 'Portal',
    navQuality: 'Qualidade',
    navCatalog: 'Produtos',
    navContact: 'Contato',
    ctaQuote: 'Solicitar orçamento',
    heroHeadline: 'Seu parceiro em fabricação de marca própria',
    heroCtaPrimary: 'Iniciar projeto privado',
    heroCtaSecondary: 'Explorar modelo',
  },
  ru: {
    navHome: 'Главная',
    navExplorer: '3D Студия',
    navDashboard: 'Портал',
    navQuality: 'Качество',
    navCatalog: 'Каталог',
    navContact: 'Контакты',
    ctaQuote: 'Запросить КП',
    heroHeadline: 'Ваш партнёр по контрактному производству',
    heroCtaPrimary: 'Начать проект СТМ',
    heroCtaSecondary: 'Модель работы',
  },
};

export const JOURNEY_STAGES = [
  {
    code: '01 · Product selection',
    badge: 'Stage 01 · Product selection',
    status: 'Portfolio',
    title: 'Curate your target portfolio',
    description:
      'Review our 570+ SKU catalog and share the molecules you want to include in your market portfolio.',
    image: STAGE_IMAGES[0],
    alt: 'Stage 1: Product Selection',
    icon: 'checklist',
  },
  {
    code: '02 · Competitive pricing',
    badge: 'Stage 02 · Competitive pricing',
    status: 'FOB / CIF',
    title: 'FOB / CIF Sea & Air quotations',
    description:
      'Our export desk provides competitive FOB or CIF Sea and Air pricing tailored for tender and trade evaluation.',
    image: STAGE_IMAGES[1],
    alt: 'Stage 2: Competitive Pricing',
    icon: 'quote',
  },
  {
    code: '03 · Mutual agreement',
    badge: 'Stage 03 · Mutual agreement',
    status: 'Contract',
    title: 'Contract & partnership alignment',
    description:
      'Once pricing and pack specifications are confirmed, our team drafts the mutual supply agreement to move forward.',
    image: STAGE_IMAGES[2],
    alt: 'Stage 3: Signing Mutual Agreement',
    icon: 'handshake',
  },
  {
    code: '04 · CTD dossier',
    badge: 'Stage 04 · CTD dossier',
    status: 'MoH ready',
    title: 'CTD dossier, legal docs & free MoH samples',
    description:
      'Our regulatory affairs team supplies complete CTD dossiers, legal certificates, and evaluation samples under your brand name for Ministry of Health filing.',
    image: STAGE_IMAGES[3],
    alt: 'Stage 4: Registration-Ready CTD Dossier',
    icon: 'folder',
  },
  {
    code: '05 · Commercial order',
    badge: 'Stage 05 · Commercial order',
    status: 'Production',
    title: 'MA approval to production initiation',
    description:
      'Following Marketing Authorization approval, we issue the final proforma invoice and schedule commercial batch manufacturing.',
    image: STAGE_IMAGES[4],
    alt: 'Stage 5: Commercial Order & Manufacturing',
    icon: 'factory',
  },
  {
    code: '06 · Quality assurance',
    badge: 'Stage 06 · Quality release',
    status: 'COA verified',
    title: 'Batch release with full shelf life',
    description:
      'Independent QC, sterility testing, and signed COA verification release every batch with full export shelf life.',
    image: STAGE_IMAGES[5],
    alt: 'Stage 6: Quality Assurance & Release',
    icon: 'shield',
  },
  {
    code: '07 · Global export',
    badge: 'Stage 07 · Global delivery',
    status: 'Incoterm',
    title: 'Shelf-ready delivery to your port',
    description:
      'Shelf-ready container or air-cargo dispatch delivered at your agreed Incoterm with complete customs clearance paperwork.',
    image: STAGE_IMAGES[6],
    alt: 'Stage 7: Global Export & Delivery',
    icon: 'globe',
  },
];

export const ALL_DOSAGE_TAGS = [
  'Oral Solid Dosage',
  'Oral Liquid Dosage',
  'Injectable (LVP & SVP)',
  'Hormonal',
  'Nutraceutical',
  'Orthopedic Implants',
];

export const EXPORT_REGIONS = [
  {
    key: 'africa',
    tab: 'Africa',
    pill: 'Africa Hub Selected',
    title: 'Africa (West, East, Central & Southern)',
    desc: 'Aspirin can provide all dosage forms—oral solid dosage, oral liquid dosage, injectable, hormonal, nutraceutical, and orthopedic implants—open for all regions with country-specific GMP approval.',
    countries:
      "Côte d'Ivoire, Benin, Burkina Faso, Cameroon, Senegal, Gambia, Sierra Leone, Ghana, Nigeria, Guinea, Mali, Niger, Togo, Chad, Angola, Rwanda, Ethiopia, Kenya, Uganda, Tanzania, Zambia, Zimbabwe, Mozambique, South Africa, Namibia, Botswana",
    reg: 'CTD Modules 1–5 + COPP, FSC, country-specific GMP approval & bilingual French/English/Portuguese SmPC & carton artwork.',
    hub: { x: 715, y: 455, qx: 815, qy: 310 },
  },
  {
    key: 'latam',
    tab: 'LATAM',
    pill: 'LATAM Hub Selected',
    title: 'LATAM Markets',
    desc: 'Aspirin can provide all dosage forms—oral solid dosage, oral liquid dosage, injectable, hormonal, nutraceutical, and orthopedic implants—open for all regions with country-specific GMP approval.',
    countries:
      'Mexico, Colombia, Bolivia, Peru, Ecuador, Paraguay, Guatemala, Nicaragua, Honduras, El Salvador, Costa Rica, Panama',
    reg: 'INVIMA / COFEPRIS / DIGEMID-aligned CTD dossier structures, country-specific GMP approval, and Spanish/Portuguese artwork.',
    hub: { x: 410, y: 490, qx: 660, qy: 260 },
  },
  {
    key: 'central-america',
    tab: 'Central America & Caribbean',
    pill: 'Central America & Caribbean Selected',
    title: 'Central America & Caribbean',
    desc: 'Aspirin can provide all dosage forms—oral solid dosage, oral liquid dosage, injectable, hormonal, nutraceutical, and orthopedic implants—open for all regions with country-specific GMP approval.',
    countries:
      'Guatemala, Nicaragua, Honduras, El Salvador, Costa Rica, Panama, Dominican Republic, Jamaica, Trinidad & Tobago, Haiti',
    reg: 'RTCA-compliant registration dossiers, apostilled COPP, country-specific GMP approval, and Spanish/English serialization.',
    hub: { x: 295, y: 405, qx: 600, qy: 220 },
  },
  {
    key: 'south-america',
    tab: 'South America',
    pill: 'South America Selected',
    title: 'South America',
    desc: 'Aspirin can provide all dosage forms—oral solid dosage, oral liquid dosage, injectable, hormonal, nutraceutical, and orthopedic implants—open for all regions with country-specific GMP approval.',
    countries: 'Colombia, Bolivia, Peru, Ecuador, Paraguay',
    reg: 'Full CMC Module 3 validation, bioequivalence references, country-specific GMP approval, and Spanish/Portuguese labeling.',
    hub: { x: 440, y: 535, qx: 680, qy: 290 },
  },
  {
    key: 'sea',
    tab: 'SE Asia & Pacific',
    pill: 'SE Asia & Pacific Selected',
    title: 'South East Asia & Pacific',
    desc: 'Aspirin can provide all dosage forms—oral solid dosage, oral liquid dosage, injectable, hormonal, nutraceutical, and orthopedic implants—open for all regions with country-specific GMP approval.',
    countries: 'Thailand, Laos, Cambodia, Vietnam, Myanmar, Philippines, Papua New Guinea',
    reg: 'ASEAN Common Technical Dossier (ACTD) Parts I–IV with country-specific GMP approval, PNG NDoH support, and localizations.',
    hub: { x: 1058, y: 432, qx: 995, qy: 335 },
  },
  {
    key: 'cis',
    tab: 'CIS',
    pill: 'CIS Hub Selected',
    title: 'CIS & Central Asia',
    desc: 'Aspirin can provide all dosage forms—oral solid dosage, oral liquid dosage, injectable, hormonal, nutraceutical, and orthopedic implants—open for all regions with country-specific GMP approval.',
    countries: 'Tajikistan, Uzbekistan, Kazakhstan, Kyrgyzstan, Turkmenistan, Azerbaijan',
    reg: 'EAEU CTD dossier format, Russian/Tajik/Kazakh/Uzbek artwork, and country-specific GMP inspection readiness.',
    hub: { x: 920, y: 208, qx: 950, qy: 275 },
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: 'EU-GMP & PIC/S GMP',
    desc: 'Manufacturing lines engineered to EU-GMP Annex 1 sterile standards and PIC/S guidelines for regulated and emerging export markets.',
    tag: 'Sterile & oral solid lines',
    tone: 'primary' as const,
    icon: 'verified',
  },
  {
    title: 'WHO-GMP Certified',
    desc: 'Validated HVAC cleanroom zoning, purified water / WFI loops, and cGMP documentation supporting global tender participation.',
    tag: 'COPP & FSC available',
    tone: 'secondary' as const,
    icon: 'health',
  },
  {
    title: 'ISO 9001 & ISO 13485',
    desc: 'Certified quality management for pharmaceutical formulations and CE-compliant titanium orthopedic surgical implants.',
    tag: 'Pharma & ortho devices',
    tone: 'primary' as const,
    icon: 'factory',
  },
  {
    title: 'CTD / ACTD Dossiers (M1–M5)',
    desc: 'Complete Modules 1–5 compiled by our international regulatory affairs team, including bilingual SmPC and PIL translations.',
    tag: 'EN / FR / ES / PT / RU',
    tone: 'secondary' as const,
    icon: 'file',
  },
  {
    title: 'ICH Zone IVb Stability',
    desc: 'Real-time (30°C/75% RH) and accelerated (40°C/75% RH) stability chambers validating full shelf life for tropical and equatorial climates.',
    tag: 'Full shelf-life release',
    tone: 'primary' as const,
    icon: 'thermostat',
  },
  {
    title: 'HPLC & Microbiology QC',
    desc: 'In-house HPLC, UV-Vis spectrophotometry, dissolution testers, Karl Fischer, and Class-100 sterility testing isolators.',
    tag: 'BP / USP / EP methods',
    tone: 'secondary' as const,
    icon: 'flask',
  },
];

export const REGULATORY_AUTHORITIES = [
  {
    tag: 'Global · WHO-GMP',
    name: 'World Health Organization (WHO-GMP)',
    desc: 'WHO Good Manufacturing Practice certified lines for global public health and tender supply.',
    logo: GMP_LOGOS.who,
    alt: 'WHO-GMP World Health Organization Good Manufacturing Practice',
  },
  {
    tag: 'European Union · EU-GMP',
    name: 'European Union GMP (EU-GMP)',
    desc: 'EU-GMP Annex 1 sterile and oral solid quality standards for regulated European markets.',
    logo: GMP_LOGOS.eu,
    alt: 'EU-GMP European Union Good Manufacturing Practice',
  },
  {
    tag: 'International · PIC/S',
    name: 'PIC/S GMP Compliance',
    desc: 'Pharmaceutical Inspection Co-operation Scheme harmonized GMP inspection standards.',
    logo: GMP_LOGOS.pics,
    alt: 'PIC/S Pharmaceutical Inspection Co-operation Scheme GMP',
  },
  {
    tag: 'Nigeria · NAFDAC',
    name: 'NAFDAC Nigeria',
    desc: 'National Agency for Food and Drug Administration and Control GMP and product registration.',
    logo: GMP_LOGOS.nafdac,
    alt: 'NAFDAC Nigeria',
  },
  {
    tag: 'South Africa · SAHPRA',
    name: 'SAHPRA South Africa',
    desc: 'South African Health Products Regulatory Authority CTD dossier and GMP alignment.',
    logo: GMP_LOGOS.sahpra,
    alt: 'SAHPRA South Africa',
  },
  {
    tag: 'Kenya · PPB',
    name: 'Pharmacy and Poisons Board (PPB Kenya)',
    desc: 'Ministry of Health Kenya Pharmacy and Poisons Board GMP inspection and registration support.',
    logo: GMP_LOGOS.ppb,
    alt: 'PPB Kenya Pharmacy and Poisons Board',
  },
  {
    tag: 'Ghana · FDA Ghana',
    name: 'FDA Ghana',
    desc: 'Food and Drugs Authority Ghana GMP compliance and finished formulation registration.',
    logo: GMP_LOGOS.fdaGhana,
    alt: 'FDA Ghana',
  },
  {
    tag: 'Uganda · NDA',
    name: 'National Drug Authority (NDA Uganda)',
    desc: 'National Drug Authority Uganda GMP certification and East African export readiness.',
    logo: GMP_LOGOS.ndaUganda,
    alt: 'NDA Uganda',
  },
  {
    tag: 'Tanzania · TFDA / TMDA',
    name: 'TFDA / TMDA Tanzania',
    desc: 'Tanzania Medicines and Medical Devices Authority (formerly TFDA) GMP and product dossiers.',
    logo: GMP_LOGOS.tmda,
    alt: 'TFDA TMDA Tanzania',
  },
  {
    tag: 'Botswana · BoMRA',
    name: 'BoMRA Botswana',
    desc: 'Botswana Medicines Regulatory Authority GMP compliance for Southern African supply.',
    logo: GMP_LOGOS.bomra,
    alt: 'BoMRA Botswana',
  },
  {
    tag: 'Philippines · FDA',
    name: 'FDA Philippines',
    desc: 'Food and Drug Administration Philippines ACTD registration and GMP documentation.',
    logo: GMP_LOGOS.fdaPh,
    alt: 'FDA Philippines',
  },
  {
    tag: 'Peru · DIGEMID',
    name: 'DIGEMID Peru',
    desc: 'Dirección General de Medicamentos, Insumos y Drogas GMP and LATAM export support.',
    logo: GMP_LOGOS.digemid,
    alt: 'DIGEMID Peru',
  },
];

export const FACILITY_ZONES = [
  {
    key: 'sterile',
    label: 'Sterile filling',
    img: FACILITY_IMAGES.sterile,
    eyebrow: 'Zone 01 · Aseptic injectables',
    title: 'ISO Class 5 cleanroom sterile filling',
    desc: 'Automated aseptic vial, ampoule, and LVP infusion filling lines operating under unidirectional laminar airflow with online stoppering, crimping, and 100% visual inspection.',
    specs: [
      'Terminal sterilization & aseptic filtration',
      'Continuous viable & non-viable particle monitoring',
      'WFI loop sanitization at 80°C+',
    ],
  },
  {
    key: 'tablet',
    label: 'Tablet & blister',
    img: FACILITY_IMAGES.tablet,
    eyebrow: 'Zone 02 · Oral solids',
    title: 'High-speed rotary tablet compression & blister',
    desc: 'Automated granulation, double-sided rotary tablet punching, film coating, and Alu-Alu / PVC-PVDC blister packaging lines in humidity-controlled suites.',
    specs: [
      'Automated weight-control rejection & metal detection',
      'Tropicalized Alu-Alu & Alu-PVC barrier packs',
      'Dedicated hormonal & beta-lactam containment',
    ],
  },
  {
    key: 'hplc',
    label: 'HPLC & analytical QC',
    img: FACILITY_IMAGES.hplc,
    eyebrow: 'Zone 03 · Analytical QC lab',
    title: 'HPLC chromatography & assay testing',
    desc: '21 CFR Part 11 compliant analytical laboratories equipped with quaternary gradient HPLCs, GC, FTIR, UV-Vis spectrophotometers, and automated dissolution baths.',
    specs: [
      'BP, USP, EP, and IP compendial method validation',
      'Full impurity profiling & residual solvent testing',
      'Signed COA issued for every export batch',
    ],
  },
  {
    key: 'stability',
    label: 'Stability chambers',
    img: FACILITY_IMAGES.stability,
    eyebrow: 'Zone 04 · ICH stability',
    title: 'ICH Zone IVb climatic stability chambers',
    desc: 'Walk-in stability chambers calibrated for real-time (30°C/75% RH) and accelerated (40°C/75% RH) studies to support 24–36 month shelf life in hot/humid markets.',
    specs: [
      '24/7 redundant power & data-logged telemetry',
      '3, 6, 9, 12, 18, 24, and 36-month pull points',
      'CTD Module 3.2.P.8 stability reports included',
    ],
  },
  {
    key: 'micro',
    label: 'Microbiology lab',
    img: FACILITY_IMAGES.micro,
    eyebrow: 'Zone 05 · Microbiology',
    title: 'Sterility, BET & microbial limit testing',
    desc: 'Dedicated biosafety cabinets and sterility testing isolators performing Bacterial Endotoxin Testing (LAL), bioburden, and environmental monitoring.',
    specs: [
      '14-day sterility testing for all LVP/SVP batches',
      'LAL kinetic endotoxin assay for injectables',
      'Water & HVAC compressed air microbial validation',
    ],
  },
] as const;

export const BATCH_RELEASE_GATES = [
  {
    gate: 'Gate 01',
    title: 'API & excipient QC',
    desc: '100% identity, assay, and impurity verification before dispensing.',
  },
  {
    gate: 'Gate 02',
    title: 'In-process controls',
    desc: 'Hourly weight, hardness, friability, pH, and fill-volume checks.',
  },
  {
    gate: 'Gate 03',
    title: 'Finished goods lab',
    desc: 'HPLC potency, dissolution, and 14-day sterility incubation.',
  },
  {
    gate: 'Gate 04',
    title: 'QA batch release',
    desc: 'Batch Manufacturing Record review and signed COA issuance.',
  },
  {
    gate: 'Gate 05',
    title: 'Export dispatch',
    desc: 'Pre-shipment inspection, serialization, and temperature-logged FCL.',
  },
];

export const PARTNER_PROFILES: Record<string, PartnerProfile> = {
  'MEDLINK-2026': {
    code: 'MEDLINK-2026',
    badge: 'B2B PARTNER PORTAL · MEDLINK PHARMA IMPORTS (WEST AFRICA)',
    company: 'MedLink Pharma Imports',
    email: 'procurement@medlink-wa.com',
    regionLabel: 'West Africa',
    dossiers: [
      {
        brand: 'DICLOFIN 75 mg/3 mL',
        spec: '10 x 3 mL Ampoules · FR/EN',
        authority: 'Senegal (ARP) & Gambia (MCA)',
        modules: 'M1–M5 Complete',
        stage: 'Registered · Batch Ready',
        stageTone: 'success',
        actionLabel: 'Reorder Batch',
        actionScope: 'Reorder DICLOFIN 75 mg/3 mL (Senegal/Gambia)',
      },
      {
        brand: 'AZITHRO-ASP 500',
        spec: 'Sterile Vial + 10 mL WFI',
        authority: 'Ethiopia (EFDA)',
        modules: 'M1–M5 Filed',
        stage: 'Artwork & QC Release',
        stageTone: 'info',
        actionLabel: 'Request COA',
        actionScope: 'Dossier Status: AZITHRO-ASP 500 (EFDA)',
      },
      {
        brand: 'TELMI-ASPIRIN 40',
        spec: '15 x 2 Alu-Alu Blister',
        authority: 'Cambodia (DDF)',
        modules: 'M1–M5 Approved',
        stage: 'In Production',
        stageTone: 'success',
        actionLabel: 'Track Dispatch',
        actionScope: 'Dispatch Update: TELMI-ASPIRIN 40 (Cambodia)',
      },
    ],
  },
  'MEKONG-2026': {
    code: 'MEKONG-2026',
    badge: 'B2B PARTNER PORTAL · MEKONG HEALTH GROUP (CAMBODIA / SE ASIA)',
    company: 'Mekong Health Group',
    email: 'regulatory@mekonghealth.kh',
    regionLabel: 'SE Asia',
    dossiers: [
      {
        brand: 'TELMI-ASPIRIN 40',
        spec: '15 x 2 Alu-Alu Blister · KH/EN',
        authority: 'Cambodia (DDF)',
        modules: 'M1–M5 Approved',
        stage: 'In Production · QC Pass',
        stageTone: 'success',
        actionLabel: 'Track Dispatch',
        actionScope: 'Dispatch Update: TELMI-ASPIRIN 40 (Cambodia DDF)',
      },
      {
        brand: 'BIOME-16 GUMMIES',
        spec: '60 Gummies Jar · ASEAN',
        authority: 'Vietnam (DAV) & Cambodia (DDF)',
        modules: 'FS / COA Verified',
        stage: 'Ready for Shipment',
        stageTone: 'success',
        actionLabel: 'Book FCL Slot',
        actionScope: 'Shipment Booking: BIOME-16 GUMMIES (SE Asia)',
      },
      {
        brand: 'CEFTAZ-ASP 1G',
        spec: 'Beta-Lactam Vial + WFI',
        authority: 'Myanmar (FDA)',
        modules: 'M1–M5 Under Review',
        stage: 'MoH Query Response Sent',
        stageTone: 'info',
        actionLabel: 'View Query Log',
        actionScope: 'Dossier Query Status: CEFTAZ-ASP 1G (Myanmar FDA)',
      },
    ],
  },
};

export type FeedbackRegionGroup = 'africa' | 'americas' | 'pacific-asia';

export interface PartnerFeedbackPhoto {
  src: string;
  alt: string;
  label: string;
  caption?: string;
  detail?: string;
}

export interface PartnerTestimonial {
  id: string;
  regionGroup: FeedbackRegionGroup;
  region: string;
  supplyType: string;
  products: string;
  quote: string;
  name: string;
  role: string;
  tone: 'primary' | 'secondary';
  featured?: boolean;
  gallery?: PartnerFeedbackPhoto[];
}

export const PARTNER_TESTIMONIALS: PartnerTestimonial[] = [
  {
    id: 'mali-custom-tooling',
    regionGroup: 'africa',
    region: 'West Africa · Mali',
    supplyType: 'Custom blister tooling & ACT supply',
    products:
      'Artemether 20 mg + Lumefantrine 120 mg · 1×6, 1×12, 1×18 & 1×24 custom blister packs',
    quote:
      '“When we requested custom blister formats for Artemether 20 mg + Lumefantrine 120 mg across 6, 12, 18, and 24 tablet packs, other manufacturers asked us to invest in the machine change parts upfront. Aspirin Healthcare’s management stepped in immediately—developing dedicated chain and blister change parts at their own commitment and delivering all four pack configurations on schedule. That kind of execution and partnership truly sets them apart.”',
    name: 'Antimalarial Import Partner',
    role: 'Mali · West Africa · Public & Private Distribution',
    tone: 'primary',
    featured: true,
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_2.42.46_PM__1__9e27fa06.jpeg',
        alt: 'Artemether 20 mg + Lumefantrine 120 mg custom 1×6 tablet blister pack produced for Mali',
        label: '1×6 Pack',
        caption: 'Artemether 20 mg + Lumefantrine 120 mg — 1×6 Pack',
        detail: 'Custom blister change-part sample supplied for Mali',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_2.42.47_PM__1__ef4a0f9a.jpeg',
        alt: 'Artemether 20 mg + Lumefantrine 120 mg custom 1×12 tablet blister pack produced for Mali',
        label: '1×12 Pack',
        caption: 'Artemether 20 mg + Lumefantrine 120 mg — 1×12 Pack',
        detail: 'Custom blister change-part sample supplied for Mali',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_2.42.47_PM_a5af4c59.jpeg',
        alt: 'Artemether 20 mg + Lumefantrine 120 mg custom 1×18 tablet blister pack produced for Mali',
        label: '1×18 Pack',
        caption: 'Artemether 20 mg + Lumefantrine 120 mg — 1×18 Pack',
        detail: 'Custom blister change-part sample supplied for Mali',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_2.42.46_PM_708ab051.jpeg',
        alt: 'Artemether 20 mg + Lumefantrine 120 mg custom 1×24 tablet blister pack produced for Mali',
        label: '1×24 Pack',
        caption: 'Artemether 20 mg + Lumefantrine 120 mg — 1×24 Pack',
        detail: 'Custom blister change-part sample supplied for Mali',
      },
    ],
  },
  {
    id: 'gambia-calendar-pack',
    regionGroup: 'africa',
    region: 'West Africa · The Gambia',
    supplyType: 'Custom calendar pack & tooling',
    products:
      'AMLOSPIN 10 (Amlodipine Besilate Tablets USP 10 mg) · 28 Tablets (2×14 calendar blister) · MCA Gambia',
    quote:
      '“To meet our patient-compliance and market requirements in The Gambia, we needed a complex 28-tablet calendar blister pack with day-of-week foil printing for AMLOSPIN 10 (Amlodipine Besilate 10 mg). Aspirin Healthcare engineered the dedicated calendar pack design, custom chain parts, and carton artwork—handling everything from tooling development to MCA-registered production and seamless delivery without a single hitch.”',
    name: 'Cardiovascular Import Partner',
    role: 'The Gambia · West Africa · Pharmacy & Retail Distribution',
    tone: 'secondary',
    featured: true,
    gallery: [
      {
        src: '/assets/aistudio/amlospin_10_gambia.jpg',
        alt: 'AMLOSPIN 10 (Amlodipine Besilate Tablets USP 10 mg) custom 28-tablet calendar blister pack and carton supplied for The Gambia',
        label: '28 Tablets · 2×14 Calendar Pack',
        caption: 'AMLOSPIN 10 — Amlodipine Besilate Tablets USP 10 mg',
        detail: 'Custom 28-tablet calendar pack (SUN–SAT foil) · Supplied for The Gambia',
      },
    ],
  },
  {
    id: 'papua-new-guinea',
    regionGroup: 'pacific-asia',
    region: 'Papua New Guinea',
    supplyType: 'Antimalarial ACT supply',
    products:
      'Artemether + Lumefantrine (20/120, 40/240 & 80/480 mg) · Antimalarial injectables · Malaria rapid diagnostic test kits',
    quote:
      '“We are highly satisfied with the services of Aspirin Healthcare. Their team is extremely supportive, professional, and cooperative throughout the process. They offer highly competitive pricing for Artemether + Lumefantrine and a wide range of antimalarial products, including injectables and malaria rapid diagnostic test kits. Their excellent product range, competitive pricing, and dedicated support make them a reliable business partner. We truly appreciate their commitment and look forward to a long-term business relationship. Highly recommended!”',
    name: 'Import & Tender Partner',
    role: 'Papua New Guinea · Antimalarial Distribution',
    tone: 'primary',
    featured: true,
  },
  {
    id: 'sierra-leone',
    regionGroup: 'africa',
    region: 'Sierra Leone',
    supplyType: 'NGO malaria program',
    products: 'Artesunate injection · Artemether + Lumefantrine tablets · Antimalarial rapid test kits',
    quote:
      '“For our NGO malaria response program, Aspirin Healthcare supplied Artesunate injection, Artemether + Lumefantrine tablets, and antimalarial rapid diagnostic test kits together in one coordinated dispatch—saving valuable lead time on urgent field orders.”',
    name: 'NGO Health Procurement Partner',
    role: 'Sierra Leone · Humanitarian & Malaria Supply',
    tone: 'secondary',
    featured: true,
  },
  {
    id: 'dominican-republic',
    regionGroup: 'americas',
    region: 'Dominican Republic',
    supplyType: 'Full container (FCL)',
    products: 'Multi-dosage finished medicines · Consolidated FCL export with full dossier & customs pack',
    quote:
      '“We imported a full container load of finished medicines from Aspirin Healthcare and received competitive factory pricing, fast delivery turnaround, and complete export documentation support right through port clearance.”',
    name: 'Full-Container Import Partner',
    role: 'Dominican Republic · Wholesale Pharmacy Trade',
    tone: 'primary',
  },
  {
    id: 'jamaica',
    regionGroup: 'americas',
    region: 'Jamaica',
    supplyType: 'Injectables & wound care',
    products: 'Hospital injectables range · Sodium Fusidate gauze patch',
    quote:
      '“Material quality across our range of sterile injectables and Sodium Fusidate gauze patches consistently met our hospital and pharmacy standards. Reliable batch finishing and careful export packing kept every shipment shelf-ready.”',
    name: 'Hospital & Retail Supply Partner',
    role: 'Jamaica · Caribbean Healthcare Distribution',
    tone: 'secondary',
  },
  {
    id: 'southern-africa',
    regionGroup: 'africa',
    region: 'Botswana, South Africa & Namibia',
    supplyType: 'Sterile pre-filled syringes',
    products: 'Enoxaparin injection (PFS — pre-filled syringes)',
    quote:
      '“Aspirin Healthcare reliably supplied Enoxaparin injection in pre-filled syringes (PFS) for our Southern Africa markets, maintaining strict sterile manufacturing standards, batch documentation, and clean cold-chain-ready export handling.”',
    name: 'Regional Institutional Partner',
    role: 'Botswana · South Africa · Namibia',
    tone: 'primary',
  },
  {
    id: 'senegal',
    regionGroup: 'africa',
    region: 'West Africa · Senegal',
    supplyType: 'Consolidated FCL',
    products: 'Oral solids · Sterile ampoules · Bilingual French/English packaging',
    quote:
      '“Aspirin Healthcare consolidated our oral solids, sterile ampoules, and bilingual French/English packaging into one FCL shipment. It reduced our customs clearance time and landed cost substantially.”',
    name: 'Dr. Amadou Diallo',
    role: 'Managing Director · MedLink Pharma Imports',
    tone: 'secondary',
  },
  {
    id: 'ethiopia',
    regionGroup: 'africa',
    region: 'East Africa · Ethiopia',
    supplyType: 'Regulatory & tender supply',
    products: 'Sterile vials · CTD M1–M5 dossiers · ICH Zone IVb stability data',
    quote:
      '“Their regulatory team guided our EFDA submission from M1–M5 compilation through artwork approval. Every sterile vial batch arrives with complete COA and Zone IVb stability documentation.”',
    name: 'Selamawit Bekele',
    role: 'Head of Regulatory & Tenders · Addis Care Distribution',
    tone: 'primary',
  },
  {
    id: 'cambodia',
    regionGroup: 'pacific-asia',
    region: 'SE Asia · Cambodia',
    supplyType: 'Private label launch',
    products: 'Telmisartan tablets · Probiotic gummies · 3D custom artwork',
    quote:
      '“The 3D Private Label Studio let our marketing team approve carton and blister artwork in days instead of weeks. We launched our Telmisartan and Probiotic Gummies line under one roof.”',
    name: 'Sokha Vann',
    role: 'Procurement Lead · Mekong Health Group',
    tone: 'secondary',
  },
];

export const REGIONAL_DESKS = [
  {
    region: 'Africa (West, East, Central & Southern)',
    markets:
      "Côte d'Ivoire, Benin, Burkina Faso, Cameroon, Senegal (ARP), Gambia (MCA), Sierra Leone, Ghana, Nigeria, Guinea, Mali, Niger, Togo, Chad, Angola, Rwanda, Ethiopia (EFDA), Kenya, Uganda, Tanzania, Zambia, Zimbabwe, Mozambique, South Africa, Namibia, Botswana",
  },
  {
    region: 'South East Asia & Pacific',
    markets: 'Thailand, Laos, Cambodia (DDF), Vietnam, Myanmar, Philippines, Papua New Guinea',
  },
  {
    region: 'LATAM, Central America & Caribbean',
    markets:
      'Mexico, Colombia, Bolivia, Peru, Nicaragua, Honduras, Guatemala, Dominican Republic, Jamaica, El Salvador, Costa Rica, Panama, Ecuador, Trinidad & Tobago, Haiti, Paraguay',
  },
  {
    region: 'CIS & Central Asia',
    markets: 'Tajikistan, Uzbekistan, Kazakhstan, Kyrgyzstan, Turkmenistan, Azerbaijan',
  },
];
