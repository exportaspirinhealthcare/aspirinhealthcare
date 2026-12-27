import { HERO_SPECIMENS, PACK_PHOTOS } from './assets';

export interface FlagshipProductSeo {
  id: string;
  studioId: string;
  sku: string;
  name: string;
  shortCode: string;
  badge: string;
  strengthLabel: string;
  packSummary: string;
  description: string;
  image: string;
  alt: string;
  highlights: string[];
  quoteScope: string;
}

export const FLAGSHIP_ANTIMALARIAL_PRODUCTS: FlagshipProductSeo[] = [
  {
    id: 'al-20-120',
    studioId: 'artemether-20-120',
    sku: 'AH-AL-20-120',
    name: 'Artemether 20 mg + Lumefantrine 120 mg Tablets',
    shortCode: 'AL 20/120 mg',
    badge: 'High-moving · Standard & paediatric',
    strengthLabel: '20 mg / 120 mg ACT',
    packSummary: '1×24, 1×12 & 1×6 Blister (Alu-PVC / Alu-Alu)',
    description:
      'High-demand WHO-GMP fixed-dose antimalarial combination supplied direct from our manufacturing line with competitive factory pricing, Zone IVb quality assurance, and prompt worldwide dispatch.',
    image: HERO_SPECIMENS.blister,
    alt: 'Artemether 20mg + Lumefantrine 120mg Tablets 1x24 blister pack manufactured by Aspirin Healthcare with WHO-GMP quality and prompt export delivery',
    highlights: [
      'Direct FOB / CIF Sea & Air best pricing',
      'WHO-GMP, signed COA & CTD M1–M5 dossier',
      'Printed or unprinted metallic foil strip',
      'Priority production & prompt port dispatch',
    ],
    quoteScope:
      'Artemether 20mg + Lumefantrine 120mg Tablets — Best Price, Quality & Prompt Delivery',
  },
  {
    id: 'al-80-480',
    studioId: 'artemether-80-480',
    sku: 'AH-AL-80-480',
    name: 'Artemether 80 mg + Lumefantrine 480 mg Tablets',
    shortCode: 'AL 80/480 mg',
    badge: 'High-moving · Adult 1×6 course',
    strengthLabel: '80 mg / 480 mg ACT',
    packSummary: '1×6 Adult Course Blister (Alu-Alu / Alu-PVC)',
    description:
      'High-strength adult single-tablet-per-dose regimen engineered for rapid tender and retail turnover. Competitive rates, HPLC-verified potency, bilingual private-label cartons, and fast delivery.',
    image: PACK_PHOTOS.artemether80,
    alt: 'Artemether 80mg + Lumefantrine 480mg Tablets 1x6 adult blister pack from Aspirin Healthcare for best price and prompt global supply',
    highlights: [
      'Bulk tender & distributor best price tiers',
      'ICH Zone IVb stability & full shelf life',
      'Custom bilingual cartons (EN/FR/ES/PT/RU)',
      'Fast-track export scheduling & air/sea freight',
    ],
    quoteScope:
      'Artemether 80mg + Lumefantrine 480mg Tablets — Best Price, Quality & Prompt Delivery',
  },
];

export const ANTIMALARIAL_FAQS = [
  {
    question:
      'How can I get the best price for Artemether 20mg + Lumefantrine 120mg and 80mg + 480mg tablets?',
    answer:
      'Aspirin Healthcare supplies both Artemether 20mg + Lumefantrine 120mg (1×24, 1×12, 1×6) and Artemether 80mg + Lumefantrine 480mg (1×6) directly from certified manufacturing lines with highly competitive FOB and CIF Sea/Air pricing for distributors, private-label brands, and Ministry of Health tenders.',
  },
  {
    question:
      'What quality certifications and dossiers come with your Artemether + Lumefantrine tablets?',
    answer:
      'Every batch is produced under WHO-GMP, EU-GMP, and PIC/S aligned systems with full HPLC analytical testing, ICH Zone IVb accelerated and real-time stability data, signed COA, COPP, FSC, and registration-ready CTD / ACTD Modules 1–5 dossiers.',
  },
  {
    question: 'Do you offer prompt global delivery and private-label branding?',
    answer:
      'Yes. Because both strengths are high-moving flagship SKUs, we prioritize rapid production scheduling, bilingual carton and leaflet customization (EN, FR, ES, PT, RU), and prompt container or air-cargo dispatch to Africa, South East Asia, LATAM, and CIS markets.',
  },
  {
    question: 'What blister pack configurations are available for AL 20/120 and AL 80/480?',
    answer:
      'Artemether 20mg + Lumefantrine 120mg is available in 1×24, 1×12, and 1×6 Alu-PVC/Alu-Alu blister packs (printed or unprinted strip). Artemether 80mg + Lumefantrine 480mg is supplied in 1×6 single-course adult blister packs with custom outer cartons.',
  },
];
