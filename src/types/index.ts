export type RouteId =
  | 'home'
  | 'explorer'
  | 'dashboard'
  | 'quality'
  | 'catalog'
  | 'contact';

export type LanguageCode = 'en' | 'fr' | 'es' | 'pt' | 'ru';

export type PackType =
  | 'carton-blister'
  | 'ampoule-box'
  | 'vial-carton'
  | 'lvp-bottle'
  | 'gummies-jar'
  | 'ortho-tray'
  | 'liquid-bottle'
  | 'sachet-box'
  | 'strip-4x4';

export type LabelLayout =
  | 'clinical-band'
  | 'diagonal-split'
  | 'sterile-stripe'
  | 'bilingual-tender';

export interface Product3D {
  id: string;
  name: string;
  generic: string;
  category: 'injectables' | 'oral-solids' | 'nutraceuticals' | 'ortho-implants' | 'specialty';
  form: string;
  pack: string;
  division: string;
  market: string;
  primary: string;
  accent: string;
  layout: LabelLayout;
  packType: PackType;
  photo: string;
  use: string;
}

export interface SavedDesign {
  id: string;
  brand: string;
  generic: string;
  pack: string;
  packType: PackType;
  primary: string;
  accent: string;
  layout: LabelLayout;
  lang: string;
  status: string;
  isDefault: boolean;
}

export interface HdPortfolioItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  packType: PackType;
  primary: string;
  accent: string;
  layout: LabelLayout;
}

export interface FormulationItem {
  name: string;
  dosageForm: string;
  drugClass: string;
  strength: string;
  pack: string;
  featured?: boolean;
}

export interface PartnerDossierRow {
  brand: string;
  spec: string;
  authority: string;
  modules: string;
  stage: string;
  stageTone: 'success' | 'info';
  actionLabel: string;
  actionScope: string;
}

export interface PartnerProfile {
  code: string;
  badge: string;
  company: string;
  email: string;
  regionLabel: string;
  dossiers: PartnerDossierRow[];
}
