import { FormulationItem } from '../types';

export const DOSAGE_FORMS = [
  'Tablets',
  'Capsules',
  'Injections',
  'LVP - Large Volume Parenterals (IV Infusions)',
  'Beta-Lactam Products',
  'Hormonal Products',
  'Nutraceuticals & Supplements',
  'Oral Liquids (Syrups, Suspensions & Oral Drops)',
  'Topical Products (Creams, Gels, Ointments & Lotions)',
  'Eye, Ear & Nasal Preparations',
  'Suppositories & Vaginal Products',
  'Medical Disposables & Surgical Supplies',
] as const;

export function getShortDosageLabel(dosage: string): string {
  const map: Record<string, string> = {
    'LVP - Large Volume Parenterals (IV Infusions)': 'LVP (IV Infusions)',
    'Oral Liquids (Syrups, Suspensions & Oral Drops)': 'Oral Liquids',
    'Topical Products (Creams, Gels, Ointments & Lotions)': 'Topical Products',
    'Eye, Ear & Nasal Preparations': 'Eye, Ear & Nasal',
    'Suppositories & Vaginal Products': 'Suppositories & Vaginal',
    'Medical Disposables & Surgical Supplies': 'Medical Disposables',
  };
  return map[dosage] || dosage;
}

const T = 'Tablets';
const C = 'Capsules';
const I = 'Injections';
const L = 'LVP - Large Volume Parenterals (IV Infusions)';
const B = 'Beta-Lactam Products';
const H = 'Hormonal Products';
const N = 'Nutraceuticals & Supplements';
const O = 'Oral Liquids (Syrups, Suspensions & Oral Drops)';
const TP = 'Topical Products (Creams, Gels, Ointments & Lotions)';
const E = 'Eye, Ear & Nasal Preparations';
const SV = 'Suppositories & Vaginal Products';
const M = 'Medical Disposables & Surgical Supplies';

export const PRODUCT_CATALOG: FormulationItem[] = [
  // =========================================================
  // 1. TABLETS
  // =========================================================
  // Flagship High-Moving Antimalarials (pinned & featured)
  { name: 'Artemether 20 mg + Lumefantrine 120 mg Tablets', dosageForm: T, drugClass: 'Antimalarial', strength: '20 mg + 120 mg', pack: '1x6, 1x12, 1x18, 1x24, 4x6 Alu-PVC / Alu-Alu Blister', featured: true },
  { name: 'Artemether 80 mg + Lumefantrine 480 mg Tablets', dosageForm: T, drugClass: 'Antimalarial', strength: '80 mg + 480 mg', pack: '1x6, 1x10 Alu-Alu / Alu-PVC Adult Blister', featured: true },
  { name: 'Artemether 40 mg + Lumefantrine 240 mg Tablets', dosageForm: T, drugClass: 'Antimalarial', strength: '40 mg + 240 mg', pack: '1x10, 1x12 Blister' },
  { name: 'Amodiaquine Tablets', dosageForm: T, drugClass: 'Antimalarial', strength: '200 mg, 600 mg', pack: '25x3 Blister' },
  { name: 'Dihydroartemisinin + Piperaquine Phosphate Tablets', dosageForm: T, drugClass: 'Antimalarial', strength: '40 mg + 320 mg', pack: '1x8 Tablets' },
  { name: 'Mefloquine Hydrochloride Tablets', dosageForm: T, drugClass: 'Antimalarial', strength: '250 mg', pack: '1x8, 1x10 Blister' },
  { name: 'Quinine Sulfate Tablets', dosageForm: T, drugClass: 'Antimalarial', strength: '300 mg, 500 mg, 600 mg', pack: '10x10 Blister' },
  { name: 'Sulfadoxine + Pyrimethamine Tablets', dosageForm: T, drugClass: 'Antimalarial', strength: '500 mg + 25 mg', pack: '1x3, 10x3, 25x3 Blister' },

  // Antibacterial & Anti-Infective
  { name: 'Azithromycin Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '100 mg, 250 mg, 500 mg', pack: '1x3, 1x5, 10x10 Alu-Alu' },
  { name: 'Ciprofloxacin Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '250 mg, 500 mg, 750 mg', pack: '10x10 Blister / Alu-Alu' },
  { name: 'Ciprofloxacin + Tinidazole Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '500 mg + 600 mg', pack: '1x10x10 Blister' },
  { name: 'Clarithromycin Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '250 mg, 500 mg', pack: '1x6, 1x10, 2x4 Alu-Alu' },
  { name: 'Co-Trimoxazole Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '480 mg, 960 mg', pack: '10x10, 25x10 Blister' },
  { name: 'Erythromycin Stearate Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '250 mg, 500 mg', pack: '10x10 Blister' },
  { name: 'Levofloxacin Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '250 mg, 500 mg, 750 mg', pack: '1x10, 10x10 Alu-Alu' },
  { name: 'Metronidazole Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '200 mg, 250 mg, 400 mg, 500 mg', pack: '10x10, 25x10, 1000s Jar' },
  { name: 'Nalidixic Acid Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '500 mg', pack: '10x10, 20s Blister' },
  { name: 'Nitrofurantoin Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '100 mg', pack: '10x10 Blister' },
  { name: 'Norfloxacin Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '200 mg, 400 mg', pack: '10x10 Blister' },
  { name: 'Norfloxacin + Metronidazole Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '400 mg + 600 mg', pack: '1x10, 10x10 Blister' },
  { name: 'Ofloxacin Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '100 mg, 200 mg, 400 mg', pack: '1x10, 10x10 Alu & Blister' },
  { name: 'Ofloxacin + Ornidazole Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '200 mg + 500 mg', pack: '1x10, 10x10 Blister' },
  { name: 'Tinidazole Tablets', dosageForm: T, drugClass: 'Antibacterial', strength: '500 mg', pack: '1x4x10, 10x10 Blister' },

  // Anti-Tubercular
  { name: 'Isoniazid Tablets', dosageForm: T, drugClass: 'Anti-Tubercular', strength: '100 mg, 300 mg', pack: '10x10, 1000s Jar' },
  { name: 'Rifampicin + Isoniazid Tablets', dosageForm: T, drugClass: 'Anti-Tubercular', strength: '150 mg + 75 mg', pack: '3x10 Blister' },
  { name: 'Rifampicin + Isoniazid + Pyrazinamide + Ethambutol (4-FDC)', dosageForm: T, drugClass: 'Anti-Tubercular', strength: '150/75/400/275 mg', pack: '3x28, 10x1x10 Blister' },

  // Anthelmintic, Antifungal & Antiviral
  { name: 'Albendazole Chewable Tablets', dosageForm: T, drugClass: 'Anthelmintic', strength: '200 mg, 400 mg', pack: '1x1, 1x2, 1x1x20, 10x10 Blister' },
  { name: 'Albendazole + Ivermectin Tablets', dosageForm: T, drugClass: 'Anthelmintic', strength: '400 mg + 6 mg', pack: '1x1 Blister' },
  { name: 'Ivermectin Tablets', dosageForm: T, drugClass: 'Anthelmintic', strength: '3 mg, 6 mg, 12 mg', pack: '1x6, 10x10 Blister' },
  { name: 'Levamisole Tablets', dosageForm: T, drugClass: 'Anthelmintic', strength: '40 mg, 150 mg', pack: '10x10, 10x25 Blister' },
  { name: 'Mebendazole Tablets', dosageForm: T, drugClass: 'Anthelmintic', strength: '100 mg, 500 mg', pack: '1x6x25, 10x10 Blister' },
  { name: 'Praziquantel Tablets', dosageForm: T, drugClass: 'Anthelmintic', strength: '600 mg', pack: '1x4, 2x4 Blister' },
  { name: 'Pyrantel Pamoate Tablets', dosageForm: T, drugClass: 'Anthelmintic', strength: '125 mg, 250 mg', pack: '10x10 Blister' },
  { name: 'Fluconazole Tablets', dosageForm: T, drugClass: 'Antifungal', strength: '150 mg, 200 mg', pack: '1x1, 1x1x10, 1x4 Blister' },
  { name: 'Griseofulvin Tablets', dosageForm: T, drugClass: 'Antifungal', strength: '125 mg, 250 mg, 500 mg', pack: '10x10 Blister' },
  { name: 'Ketoconazole Tablets', dosageForm: T, drugClass: 'Antifungal', strength: '200 mg', pack: '10x10 Blister' },
  { name: 'Nystatin Oral Tablets', dosageForm: T, drugClass: 'Antifungal', strength: '500,000 IU', pack: '2x10, 10x10 Blister' },
  { name: 'Terbinafine Tablets', dosageForm: T, drugClass: 'Antifungal', strength: '250 mg', pack: '1x7, 1x14 Blister' },
  { name: 'Aciclovir Tablets', dosageForm: T, drugClass: 'Antiviral', strength: '200 mg, 400 mg, 800 mg', pack: '3x10, 10x10 Blister' },
  { name: 'Tenofovir Disoproxil Fumarate Tablets', dosageForm: T, drugClass: 'Antiviral', strength: '300 mg', pack: '30s Bottle' },

  // Antidiabetic
  { name: 'Glibenclamide Tablets', dosageForm: T, drugClass: 'Antidiabetic', strength: '5 mg', pack: '10x10 Blister' },
  { name: 'Gliclazide Tablets (IR / SR)', dosageForm: T, drugClass: 'Antidiabetic', strength: '30 mg, 40 mg, 60 mg, 80 mg', pack: '1x10, 10x10 Blister' },
  { name: 'Gliclazide + Metformin Tablets', dosageForm: T, drugClass: 'Antidiabetic', strength: '80 mg + 500 mg', pack: '10x10 Blister' },
  { name: 'Glimepiride Tablets', dosageForm: T, drugClass: 'Antidiabetic', strength: '1 mg, 2 mg, 3 mg, 4 mg', pack: '1x10, 10x10 Blister' },
  { name: 'Metformin Hydrochloride Tablets (IR / SR)', dosageForm: T, drugClass: 'Antidiabetic', strength: '500 mg, 850 mg, 1000 mg', pack: '3x10, 10x10 Alu-PVC' },
  { name: 'Metformin + Glibenclamide Tablets', dosageForm: T, drugClass: 'Antidiabetic', strength: '500 mg + 5 mg', pack: '3x10, 60s Blister' },
  { name: 'Sitagliptin / Empagliflozin Tablets', dosageForm: T, drugClass: 'Antidiabetic', strength: '50 mg, 100 mg | 10 mg, 25 mg', pack: '2x14 Alu-Alu' },
  { name: 'Vildagliptin Tablets (Vildoprin)', dosageForm: T, drugClass: 'Antidiabetic', strength: '50 mg', pack: '10x6 Alu-Alu' },
  { name: 'Vildagliptin + Metformin Tablets (Vildoprin-M)', dosageForm: T, drugClass: 'Antidiabetic', strength: '50 mg + 500 mg, 50 mg + 1000 mg', pack: '1x10, 10x6 Alu-Alu' },

  // Cardiovascular, Antihypertensive & Lipid-Lowering
  { name: 'Amlodipine Besilate Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '2.5 mg, 5 mg, 10 mg', pack: '2x14, 6x10, 10x10 Blister' },
  { name: 'Bisoprolol Fumarate Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '2.5 mg, 5 mg, 10 mg', pack: '1x10, 2x14 Alu-Alu' },
  { name: 'Bisoprolol + Hydrochlorothiazide Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '2.5/6.25 mg, 5/6.25 mg', pack: '1x10 Alu-Alu' },
  { name: 'Captopril Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '25 mg, 50 mg', pack: '6x10, 10x10 Blister' },
  { name: 'Enalapril Maleate Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '2.5 mg, 5 mg, 10 mg', pack: '1x10, 6x10, 10x10 Alu' },
  { name: 'Losartan Potassium Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '25 mg, 50 mg, 100 mg', pack: '10x10 Blister' },
  { name: 'Losartan + Hydrochlorothiazide Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '50/12.5 mg, 100/25 mg', pack: '3x10, 10x10 Blister' },
  { name: 'Methyldopa Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '250 mg', pack: '10x10, 60s Pack' },
  { name: 'Nifedipine Tablets (IR / SR)', dosageForm: T, drugClass: 'Antihypertensive', strength: '10 mg, 20 mg, 30 mg, 60 mg', pack: '1x10 Alu, 6x10, 10x10' },
  { name: 'Ramipril Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '2.5 mg, 5 mg, 10 mg', pack: '1x10 Alu-Alu' },
  { name: 'Ramipril + Amlodipine Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '5 mg + 5 mg, 10 mg + 5 mg', pack: '1x10 Alu-Alu' },
  { name: 'Ramipril + Hydrochlorothiazide Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '10 mg + 25 mg', pack: '10x10 Blister' },
  { name: 'Telmisartan & Telmisartan-HCTZ Tablets', dosageForm: T, drugClass: 'Antihypertensive', strength: '20 mg, 40 mg, 80 mg | 40/12.5 mg', pack: '15x2, 10x6, 3x10 Alu-Alu' },
  { name: 'Aspirin Low-Dose Tablets', dosageForm: T, drugClass: 'Cardiovascular / Diuretic / Lipid-Lowering', strength: '75 mg, 100 mg', pack: '3x10, 10x10 Blister' },
  { name: 'Atorvastatin & Rosuvastatin Tablets', dosageForm: T, drugClass: 'Cardiovascular / Diuretic / Lipid-Lowering', strength: '10 mg, 20 mg, 40 mg, 80 mg', pack: '1x10, 3x10, 10x10 Alu-Alu' },
  { name: 'Clopidogrel Tablets', dosageForm: T, drugClass: 'Cardiovascular / Diuretic / Lipid-Lowering', strength: '75 mg', pack: '1x28, 2x14, 10x10 Alu-Alu' },
  { name: 'Digoxin Tablets', dosageForm: T, drugClass: 'Cardiovascular / Diuretic / Lipid-Lowering', strength: '0.25 mg', pack: '6x10, 10x10 Blister' },
  { name: 'Furosemide Tablets', dosageForm: T, drugClass: 'Cardiovascular / Diuretic / Lipid-Lowering', strength: '40 mg', pack: '10x10 Blister' },
  { name: 'Hydrochlorothiazide Tablets', dosageForm: T, drugClass: 'Cardiovascular / Diuretic / Lipid-Lowering', strength: '12.5 mg, 25 mg, 50 mg', pack: '10x10 Blister' },
  { name: 'Simvastatin Tablets', dosageForm: T, drugClass: 'Cardiovascular / Diuretic / Lipid-Lowering', strength: '20 mg, 40 mg', pack: '3x10, 60s Pack' },
  { name: 'Spironolactone Tablets', dosageForm: T, drugClass: 'Cardiovascular / Diuretic / Lipid-Lowering', strength: '25 mg, 50 mg, 100 mg', pack: '10x10, 60s Pack' },

  // Analgesic, Antipyretic & Anti-Inflammatory
  { name: 'Aceclofenac + Paracetamol + Serratiopeptidase Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '100/325/15 mg', pack: '10x10 Blister' },
  { name: 'Butylscopolamine + Paracetamol Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '10 mg + 500 mg', pack: '6x10 Blister' },
  { name: 'Diclofenac Potassium Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '50 mg, 100 mg', pack: '1x10x10 Blister' },
  { name: 'Diclofenac Potassium + Paracetamol + Chlorzoxazone Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '50/325/250 mg', pack: '10x10 Blister' },
  { name: 'Diclofenac + Paracetamol Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '50 mg + 500 mg', pack: '1x10x10, 10x10 Blister' },
  { name: 'Diclofenac Sodium Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '50 mg, 100 mg', pack: '1x10, 10x10 Blister' },
  { name: 'Dipyrone (Metamizole) Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '500 mg', pack: '10x10, 10x100 Blister' },
  { name: 'Etoricoxib Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '60 mg, 90 mg, 120 mg', pack: '3x10, 90s Pack' },
  { name: 'Ibuprofen Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '200 mg, 400 mg, 600 mg', pack: '10x10, 1000s Jar' },
  { name: 'Ibuprofen + Paracetamol Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '400 mg + 325 mg', pack: '2x10, 10x10 Blister' },
  { name: 'Ibuprofen + Paracetamol + Caffeine Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '200/325/40 mg', pack: '1x10x25 Blister' },
  { name: 'Nimesulide Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '100 mg', pack: '10x10 Blister' },
  { name: 'Paracetamol Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '500 mg, 650 mg, 1000 mg', pack: '1x10, 10x10, 10x25, 10x100, 1000s Jar' },
  { name: 'Paracetamol + Caffeine Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '500 mg + 65 mg', pack: '2x10x10, 2x12x20 Blister' },
  { name: 'Paracetamol + Chlorpheniramine Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '500 mg + 4 mg', pack: '2x12x20 Blister' },
  { name: 'Paracetamol + Chlorpheniramine + Bromhexine Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '325 mg + 4 mg + 4 mg', pack: '50x1x4 Blister' },
  { name: 'Paracetamol + Diclofenac + Caffeine Effervescent / Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '500/50/30 mg | 325/50/30 mg', pack: '4x4 Effervescent / 1x10x25 Blister' },
  { name: 'Paracetamol Effervescent Tablets (Plain / Orange SF)', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '500 mg', pack: '4x4 Foil Strip' },
  { name: 'Tramadol Hydrochloride Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '50 mg, 100 mg', pack: '3x10, 10x10 Blister' },
  { name: 'Tramadol + Paracetamol Tablets', dosageForm: T, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '37.5 mg + 325 mg', pack: '10x1x10 Blister' },

  // CNS, Antipsychotic & Anticonvulsant
  { name: 'Amitriptyline Tablets', dosageForm: T, drugClass: 'Antidepressant / Anticonvulsant / CNS', strength: '10 mg, 25 mg', pack: '1x3x10, 2x10x10 Blister' },
  { name: 'Carbamazepine Tablets', dosageForm: T, drugClass: 'Antidepressant / Anticonvulsant / CNS', strength: '200 mg', pack: '10x10 Blister' },
  { name: 'Diazepam Tablets', dosageForm: T, drugClass: 'Antidepressant / Anticonvulsant / CNS', strength: '5 mg, 10 mg', pack: '10x10 Blister' },
  { name: 'Haloperidol Tablets', dosageForm: T, drugClass: 'Antipsychotic', strength: '1.5 mg, 5 mg, 10 mg', pack: '10x10, 60s Pack' },
  { name: 'Olanzapine Tablets', dosageForm: T, drugClass: 'Antipsychotic', strength: '5 mg, 10 mg', pack: '10x10 Alu-Alu' },
  { name: 'Phenobarbital Tablets', dosageForm: T, drugClass: 'Antidepressant / Anticonvulsant / CNS', strength: '50 mg, 100 mg', pack: '10x10 Blister' },
  { name: 'Piracetam Tablets', dosageForm: T, drugClass: 'Antidepressant / Anticonvulsant / CNS', strength: '800 mg, 1200 mg', pack: '10x10 Blister' },
  { name: 'Pregabalin Tablets (IR / SR)', dosageForm: T, drugClass: 'Antidepressant / Anticonvulsant / CNS', strength: '50 mg, 75 mg, 150 mg', pack: '1x10 Alu-Alu' },
  { name: 'Quetiapine Tablets', dosageForm: T, drugClass: 'Antipsychotic', strength: '25 mg, 100 mg', pack: '10x10 Blister' },
  { name: 'Risperidone Tablets', dosageForm: T, drugClass: 'Antipsychotic', strength: '1 mg, 2 mg, 4 mg', pack: '10x10 Alu-Alu' },
  { name: 'Sertraline / Escitalopram Tablets', dosageForm: T, drugClass: 'Antidepressant / Anticonvulsant / CNS', strength: '50 mg, 100 mg | 10 mg, 20 mg', pack: '10x10 Alu-Alu' },
  { name: 'Sodium Valproate Tablets', dosageForm: T, drugClass: 'Antidepressant / Anticonvulsant / CNS', strength: '200 mg, 300 mg, 500 mg', pack: '10x10, 60s Pack' },

  // Gastrointestinal
  { name: 'Activated Charcoal Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '300 mg', pack: '1x10x10 Blister' },
  { name: 'Antacid Chewable Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: 'Standard USP/BP', pack: '10x10 Blister' },
  { name: 'Bisacodyl Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '5 mg', pack: '10x10 Blister' },
  { name: 'Cimetidine Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '200 mg, 400 mg', pack: '10x10 Blister' },
  { name: 'Domperidone Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '10 mg', pack: '10x10, 60s Pack' },
  { name: 'Doxylamine + Dicyclomine + Pyridoxine Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '10/10/10 mg', pack: '3x10, 30s Pack' },
  { name: 'Esomeprazole Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '20 mg, 40 mg', pack: '1x10 Alu-Alu' },
  { name: 'Hyoscine Butylbromide Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '10 mg', pack: '6x10, 10x10 Blister' },
  { name: 'Lansoprazole Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '15 mg, 30 mg', pack: '1x10 Alu-Alu' },
  { name: 'Loperamide Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '2 mg', pack: '2x10, 6x25, 10x10 Blister' },
  { name: 'Metoclopramide Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '10 mg', pack: '10x10 Blister' },
  { name: 'Omeprazole + Domperidone Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '20 mg + 10 mg', pack: '1x10 Alu-Alu' },
  { name: 'Omeprazole + Clarithromycin + Amoxicillin H. Pylori Kit', dosageForm: T, drugClass: 'Gastrointestinal', strength: '20/500/1000 mg', pack: '10x10 Combo Pack' },
  { name: 'Ondansetron Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '4 mg, 8 mg', pack: '10x10 Blister' },
  { name: 'Pantoprazole Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '20 mg, 40 mg', pack: '1x10, 1x15, 3x10, 10x10 Alu-Alu' },
  { name: 'Pantoprazole + Domperidone Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '20 mg, 40 mg', pack: '1x10 Alu-Alu' },
  { name: 'Rabeprazole Sodium Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '20 mg', pack: '1x10 Alu-Alu' },
  { name: 'Ranitidine Hydrochloride Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '150 mg, 300 mg', pack: '10x10 Blister' },
  { name: 'Sodium Bicarbonate Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '500 mg, 1000 mg', pack: '1x10 Blister' },
  { name: 'Ursodeoxycholic Acid Tablets', dosageForm: T, drugClass: 'Gastrointestinal', strength: '150 mg, 300 mg', pack: '10x10 Blister' },
  { name: 'Vonoprazan Tablets (Vonacid-20)', dosageForm: T, drugClass: 'Gastrointestinal', strength: '10 mg, 20 mg', pack: '3x10 Alu-Alu' },

  // Antihistamine, Anti-Allergy & Respiratory
  { name: 'Aminophylline Tablets', dosageForm: T, drugClass: 'Antihistamine / Anti-Allergy / Respiratory', strength: '100 mg, 200 mg', pack: '10x10 Blister' },
  { name: 'Antigripal Cold & Flu Tablets', dosageForm: T, drugClass: 'Antihistamine / Anti-Allergy / Respiratory', strength: 'Combination', pack: '25x4 Blister' },
  { name: 'Cetirizine Tablets', dosageForm: T, drugClass: 'Antihistamine / Anti-Allergy / Respiratory', strength: '10 mg', pack: '1x10, 10x10 Blister' },
  { name: 'Chlorpheniramine Maleate Tablets', dosageForm: T, drugClass: 'Antihistamine / Anti-Allergy / Respiratory', strength: '4 mg', pack: '1x4x25, 2x10x50, 1000s Jar' },
  { name: 'Cyproheptadine Tablets', dosageForm: T, drugClass: 'Antihistamine / Anti-Allergy / Respiratory', strength: '4 mg', pack: '1x10, 1x30x50, 5x10 Blister' },
  { name: 'Desloratadine Tablets', dosageForm: T, drugClass: 'Antihistamine / Anti-Allergy / Respiratory', strength: '5 mg', pack: '1x10, 2x10 Alu-Alu' },
  { name: 'Loratadine Tablets', dosageForm: T, drugClass: 'Antihistamine / Anti-Allergy / Respiratory', strength: '10 mg', pack: '2x10, 10x10 Blister' },
  { name: 'Montelukast Tablets', dosageForm: T, drugClass: 'Antihistamine / Anti-Allergy / Respiratory', strength: '10 mg', pack: '1x10, 10x10 Blister' },
  { name: 'Promethazine Tablets', dosageForm: T, drugClass: 'Antihistamine / Anti-Allergy / Respiratory', strength: '25 mg', pack: '10x10 Blister' },
  { name: 'Salbutamol Tablets', dosageForm: T, drugClass: 'Antihistamine / Anti-Allergy / Respiratory', strength: '2 mg, 4 mg', pack: '10x10 Blister' },

  // Men's Health
  { name: 'Sildenafil Citrate Tablets', dosageForm: T, drugClass: "Men's Health", strength: '50 mg, 100 mg', pack: '1x4, 1x6, 1x10, 10x4 Blister' },
  { name: 'Sildenafil Chewable Fruit Flavored Tablets', dosageForm: T, drugClass: "Men's Health", strength: '100 mg', pack: '1x4x10 Blister' },
  { name: 'Sildenafil + Dapoxetine Tablets', dosageForm: T, drugClass: "Men's Health", strength: '100 mg + 60 mg', pack: '1x4x10 Blister' },
  { name: 'Sildenafil Oral Jelly (ASPIFORCE Gel)', dosageForm: T, drugClass: "Men's Health", strength: '100 mg / 5 g', pack: '10x5 g, 1x7 Sachets' },
  { name: 'Tadalafil Tablets', dosageForm: T, drugClass: "Men's Health", strength: '10 mg, 20 mg', pack: '1x4, 6x10, 10x4 Blister' },

  // Other Tablets
  { name: 'Allopurinol Tablets', dosageForm: T, drugClass: 'Other Tablets', strength: '100 mg, 300 mg', pack: '10x10, 1000s Jar' },
  { name: 'Caffeine Anhydrous + Thiamine Tablets', dosageForm: T, drugClass: 'Other Tablets', strength: '150 mg + 100 mg', pack: '2x1x50 Blister' },
  { name: 'Chewable Glucose Tablets (Orange)', dosageForm: T, drugClass: 'Other Tablets', strength: '3.4 g', pack: '150s Jar' },
  { name: 'Ethamsylate Tablets', dosageForm: T, drugClass: 'Other Tablets', strength: '250 mg, 500 mg', pack: '1x10 Blister' },
  { name: 'Folic Acid Tablets', dosageForm: T, drugClass: 'Other Tablets', strength: '5 mg', pack: '1x10, 3x10, 10x10 Blister' },
  { name: 'ORS (2 Sachets Orange) + Zinc Sulphate Combo Kit', dosageForm: T, drugClass: 'Other Tablets', strength: '20.5 g + 20 mg', pack: 'Combo Pack' },
  { name: 'Papaverine Tablets', dosageForm: T, drugClass: 'Other Tablets', strength: '40 mg', pack: '10x10 Blister' },
  { name: 'Potassium Iodide Tablets', dosageForm: T, drugClass: 'Other Tablets', strength: '300 mcg', pack: '5x10 Blister' },
  { name: 'Safe Water Purification Tablets (NaDCC)', dosageForm: T, drugClass: 'Other Tablets', strength: 'Standard Export', pack: '10x10 Blister' },
  { name: 'Tranexamic Acid Tablets', dosageForm: T, drugClass: 'Other Tablets', strength: '500 mg', pack: '10x10 Blister' },
  { name: 'Zinc Sulfate Tablets', dosageForm: T, drugClass: 'Other Tablets', strength: '10 mg, 20 mg', pack: '10x10 Blister' },

  // =========================================================
  // 2. CAPSULES
  // =========================================================
  { name: 'Chloramphenicol Capsules', dosageForm: C, drugClass: 'Antibacterial', strength: '250 mg, 500 mg', pack: '10x10 Blister' },
  { name: 'Clindamycin Capsules', dosageForm: C, drugClass: 'Antibacterial', strength: '150 mg, 300 mg', pack: '1x10, 10x10 Blister' },
  { name: 'Doxycycline Capsules', dosageForm: C, drugClass: 'Antibacterial', strength: '100 mg', pack: '10x10 Blister' },
  { name: 'Lincomycin Capsules', dosageForm: C, drugClass: 'Antibacterial', strength: '500 mg', pack: '1x100 Blister' },
  { name: 'Rifampicin Capsules', dosageForm: C, drugClass: 'Antibacterial', strength: '300 mg', pack: '3x10 Blister' },
  { name: 'Tetracycline Capsules', dosageForm: C, drugClass: 'Antibacterial', strength: '250 mg, 500 mg', pack: '10x10 Blister' },
  { name: 'Fluconazole Capsules', dosageForm: C, drugClass: 'Antifungal', strength: '150 mg', pack: '1x1, 1x4 Blister' },
  { name: 'Itraconazole Capsules', dosageForm: C, drugClass: 'Antifungal', strength: '100 mg, 200 mg', pack: '1x4, 1x10 Alu-Alu' },
  { name: 'Atorvastatin + Aspirin Capsules', dosageForm: C, drugClass: 'Cardiovascular', strength: '10/75, 10/150, 20/75, 20/150 mg', pack: '1x10 Alu-Alu' },
  { name: 'Atorvastatin + Aspirin + Clopidogrel Capsules', dosageForm: C, drugClass: 'Cardiovascular', strength: '10/75/75, 20/75/75 mg', pack: '1x10 Alu-Alu' },
  { name: 'Calcium Dobesilate Capsules', dosageForm: C, drugClass: 'Cardiovascular', strength: '500 mg', pack: '6x10 Blister' },
  { name: 'Ramipril Capsules', dosageForm: C, drugClass: 'Cardiovascular', strength: '2.5 mg, 5 mg, 10 mg', pack: '10x10 Blister' },
  { name: 'Celecoxib Capsules', dosageForm: C, drugClass: 'Analgesic & Anti-Inflammatory', strength: '100 mg, 200 mg', pack: '10x10 Blister' },
  { name: 'Indomethacin Capsules', dosageForm: C, drugClass: 'Analgesic & Anti-Inflammatory', strength: '25 mg', pack: '10x25 Blister' },
  { name: 'Paracetamol + Ibuprofen + Caffeine Capsules', dosageForm: C, drugClass: 'Analgesic & Anti-Inflammatory', strength: '150 mg + 50 mg + 150 mg', pack: '10x10 Blister' },
  { name: 'Piroxicam Capsules', dosageForm: C, drugClass: 'Analgesic & Anti-Inflammatory', strength: '20 mg', pack: '10x10 Blister' },
  { name: 'Thiocolchicoside Capsules', dosageForm: C, drugClass: 'Analgesic & Anti-Inflammatory', strength: '4 mg, 8 mg', pack: '3x10 Blister' },
  { name: 'Tramadol Capsules', dosageForm: C, drugClass: 'Analgesic & Anti-Inflammatory', strength: '50 mg', pack: '10x10 Blister' },
  { name: 'Esomeprazole Gastro-Resistant Capsules', dosageForm: C, drugClass: 'Gastrointestinal', strength: '20 mg, 40 mg', pack: '3x10, 10x10 Alu-Alu' },
  { name: 'Lansoprazole Capsules', dosageForm: C, drugClass: 'Gastrointestinal', strength: '30 mg', pack: '10x10 Alu-Alu' },
  { name: 'Loperamide Capsules', dosageForm: C, drugClass: 'Gastrointestinal', strength: '2 mg', pack: '1x10x10 Blister' },
  { name: 'Omeprazole Capsules', dosageForm: C, drugClass: 'Gastrointestinal', strength: '20 mg, 40 mg', pack: '1x10, 1x15, 3x10, 10x10 Alu-Alu' },
  { name: 'Omeprazole + Domperidone SR Capsules', dosageForm: C, drugClass: 'Gastrointestinal', strength: '20 mg + 30 mg', pack: '1x10, 10x10 Alu-Alu' },
  { name: 'Simethicone Hyper-Relief Softgel Capsules', dosageForm: C, drugClass: 'Gastrointestinal', strength: 'Standard USP', pack: '20x10 Blister' },
  { name: 'Isotretinoin (Micronized) Softgel Capsules', dosageForm: C, drugClass: 'Dermatology', strength: '10 mg, 20 mg', pack: '1x10, 3x10 Blister' },

  // =========================================================
  // 3. INJECTIONS (SVP)
  // =========================================================
  { name: 'Amikacin Injection', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '500 mg/2 mL', pack: '10x2 mL, 12s Vials' },
  { name: 'Azithromycin Injection', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '500 mg', pack: 'Vial + 10 mL WFI' },
  { name: 'Chloramphenicol Injection', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '1 g', pack: '25, 50 Vials' },
  { name: 'Clarithromycin Injection', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '500 mg', pack: 'Sterile Vial' },
  { name: 'Clindamycin Injection', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '150 mg/2 mL, 300 mg, 600 mg', pack: '10x2 mL Ampoules' },
  { name: 'Gentamicin Injection', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '80 mg/2 mL', pack: '100 Ampoules' },
  { name: 'Kanamycin Sulphate Injection', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '1 g', pack: '25 Ampoules / 50 Vials' },
  { name: 'Lincomycin Injection', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '300 mg/mL, 600 mg/2 mL', pack: '10x2 mL Ampoules' },
  { name: 'Spectinomycin Injection', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '2 g', pack: 'Sterile Vial' },
  { name: 'Streptomycin Injection', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '1 g/7 mL', pack: '50 Vials' },
  { name: 'Vancomycin IV Injection with WFI', dosageForm: I, drugClass: 'Antibacterial (Non Beta-Lactam)', strength: '500 mg, 1 g', pack: 'Vial + 20 mL WFI' },

  { name: 'Alpha-Beta Arteether Injection', dosageForm: I, drugClass: 'Antimalarial', strength: '150 mg/2 mL, 225 mg/3 mL', pack: '3 Ampoules' },
  { name: 'Artemether Injection', dosageForm: I, drugClass: 'Antimalarial', strength: '20 mg, 40 mg, 80 mg', pack: '6 Ampoules, 5x1x5' },
  { name: 'Artesunate Injection', dosageForm: I, drugClass: 'Antimalarial', strength: '30, 60, 120, 180, 200, 220 mg', pack: 'Vial + 1 mL Sod. Bicarb + 5 mL NaCl' },
  { name: 'Quinine Dihydrochloride Injection', dosageForm: I, drugClass: 'Antimalarial', strength: '500 mg, 600 mg/2 mL', pack: '10, 100 Ampoules' },

  { name: 'Aciclovir IV Injection with WFI', dosageForm: I, drugClass: 'Antiviral & Antifungal', strength: '250 mg, 500 mg', pack: 'Sterile Lyophilized Vial + WFI' },
  { name: 'Amphotericin B Injection', dosageForm: I, drugClass: 'Antiviral & Antifungal', strength: '50 mg', pack: 'Sterile Lyophilized Vial' },

  { name: 'Diclofenac Sodium Injection', dosageForm: I, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '25 mg/mL, 75 mg/3 mL', pack: '10x3 mL Ampoules' },
  { name: 'Dipyrone (Metamizole) Injection', dosageForm: I, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '2.5 g/5 mL', pack: '100 Ampoules' },
  { name: 'Ketorolac Injection', dosageForm: I, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '30 mg/mL', pack: '10x1 mL Ampoules' },
  { name: 'Paracetamol Injection', dosageForm: I, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '150 mg/mL, 300 mg/2 mL', pack: '10x2 mL Ampoules' },
  { name: 'Tramadol Injection', dosageForm: I, drugClass: 'Analgesic / Antipyretic / Anti-Inflammatory', strength: '100 mg/2 mL', pack: '10 Ampoules' },

  { name: 'Cimetidine Injection', dosageForm: I, drugClass: 'Gastrointestinal', strength: '200 mg/2 mL', pack: '10 Ampoules (2 mL)' },
  { name: 'Esomeprazole Lyophilized IV Injection', dosageForm: I, drugClass: 'Gastrointestinal', strength: '40 mg/5 mL', pack: 'Vial + WFI' },
  { name: 'Hyoscine Butylbromide Injection', dosageForm: I, drugClass: 'Gastrointestinal', strength: '10 mg, 20 mg/mL', pack: '10, 100 Ampoules' },
  { name: 'Metoclopramide Injection', dosageForm: I, drugClass: 'Gastrointestinal', strength: '10 mg/2 mL', pack: '10, 100 Ampoules' },
  { name: 'Omeprazole Injection', dosageForm: I, drugClass: 'Gastrointestinal', strength: '40 mg', pack: 'Vial + 10 mL WFI' },
  { name: 'Ondansetron Injection', dosageForm: I, drugClass: 'Gastrointestinal', strength: '4 mg/2 mL, 8 mg/4 mL', pack: '10 Ampoules' },
  { name: 'Pantoprazole Injection with WFI', dosageForm: I, drugClass: 'Gastrointestinal', strength: '40 mg', pack: 'Vial + 10 mL NaCl / WFI' },
  { name: 'Rabeprazole Sodium IV Injection', dosageForm: I, drugClass: 'Gastrointestinal', strength: '20 mg', pack: 'Vial + 10 mL NaCl / WFI' },
  { name: 'Ranitidine Injection', dosageForm: I, drugClass: 'Gastrointestinal', strength: '50 mg/2 mL', pack: '10 Ampoules' },

  { name: 'Chlorpheniramine Injection', dosageForm: I, drugClass: 'Antihistamine', strength: '10 mg/mL', pack: '10x1 mL Ampoules' },
  { name: 'Promethazine Injection', dosageForm: I, drugClass: 'Antihistamine', strength: '25 mg/mL, 50 mg/2 mL', pack: '10, 100 Ampoules' },

  { name: 'Citicoline Injection', dosageForm: I, drugClass: 'Antipsychotic / Sedative / Anticonvulsant', strength: '500 mg, 1000 mg', pack: '5 Ampoules' },
  { name: 'Diazepam Solution Injection', dosageForm: I, drugClass: 'Antipsychotic / Sedative / Anticonvulsant', strength: '10 mg/2 mL', pack: '10 Ampoules (2 mL)' },
  { name: 'Haloperidol Injection', dosageForm: I, drugClass: 'Antipsychotic / Sedative / Anticonvulsant', strength: '5 mg/mL', pack: '10 Ampoules' },
  { name: 'Midazolam Injection', dosageForm: I, drugClass: 'Antipsychotic / Sedative / Anticonvulsant', strength: '15 mg/3 mL', pack: '10 Ampoules' },
  { name: 'Phenobarbital Injection', dosageForm: I, drugClass: 'Antipsychotic / Sedative / Anticonvulsant', strength: '100 mg/mL', pack: '10 Ampoules' },
  { name: 'Phenytoin Injection', dosageForm: I, drugClass: 'Antipsychotic / Sedative / Anticonvulsant', strength: '100 mg/2 mL', pack: '10x2 mL Ampoules' },

  { name: 'Bupivacaine Hydrochloride Injection', dosageForm: I, drugClass: 'Anaesthesia / Muscle Relaxant / Reversal Agents', strength: '0.5% w/v (20 mL), 20 mg/4 mL', pack: '1, 10 Ampoules' },
  { name: 'Ketamine Injection', dosageForm: I, drugClass: 'Anaesthesia / Muscle Relaxant / Reversal Agents', strength: '50 mg/10 mL', pack: '1, 5 Ampoules / Vial' },
  { name: 'Lidocaine Injection', dosageForm: I, drugClass: 'Anaesthesia / Muscle Relaxant / Reversal Agents', strength: '1%, 2%', pack: '20 mL, 50 mL Vials' },
  { name: 'Lidocaine + Epinephrine Anaesthetic Injection', dosageForm: I, drugClass: 'Anaesthesia / Muscle Relaxant / Reversal Agents', strength: '2% + 1:80,000', pack: '50 Vials' },
  { name: 'Naloxone Injection', dosageForm: I, drugClass: 'Anaesthesia / Muscle Relaxant / Reversal Agents', strength: '0.4 mg/mL', pack: '10 Ampoules' },
  { name: 'Neostigmine Methylsulfate Injection', dosageForm: I, drugClass: 'Anaesthesia / Muscle Relaxant / Reversal Agents', strength: '0.5 mg/mL', pack: '10 Ampoules' },
  { name: 'Propofol Injection', dosageForm: I, drugClass: 'Anaesthesia / Muscle Relaxant / Reversal Agents', strength: '1% w/v (20 mL)', pack: 'Single-Dose Vial' },
  { name: 'Suxamethonium (Succinylcholine) Chloride Injection', dosageForm: I, drugClass: 'Anaesthesia / Muscle Relaxant / Reversal Agents', strength: '50 mg/2 mL, 100 mg/2 mL', pack: '10 Ampoules' },

  { name: 'Adrenaline (Epinephrine) Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '1 mg/mL (1:1000)', pack: '10, 100 Ampoules' },
  { name: 'Aminophylline Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '250 mg/10 mL', pack: '10, 50 Ampoules' },
  { name: 'Atropine Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '0.6 mg/mL, 1 mg/mL', pack: '10, 100 Ampoules' },
  { name: 'Dopamine Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '200 mg/5 mL', pack: '10 Ampoules' },
  { name: 'Ephedrine Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '30 mg/mL', pack: '10 Ampoules' },
  { name: 'Ethamsylate Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '250 mg/2 mL', pack: '10x2 mL Ampoules' },
  { name: 'Furosemide Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '20 mg/2 mL', pack: '100 Ampoules' },
  { name: 'Heparin Sodium IV Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '25,000 IU / 5 mL', pack: 'Single Vial' },
  { name: 'Hydralazine Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '20 mg/mL', pack: '10 Ampoules' },
  { name: 'Nitroglycerin IV Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '25 mg/5 mL', pack: '5 Ampoules' },
  { name: 'Noradrenaline Concentrate IV Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '2 mg/2 mL, 4 mg/2 mL', pack: '10 Ampoules (2 mL)' },
  { name: 'Papaverine Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '40 mg/mL', pack: '10 Ampoules' },
  { name: 'Salbutamol Injection', dosageForm: I, drugClass: 'Cardiovascular / Emergency / Respiratory', strength: '0.5 mg/mL', pack: '10 Ampoules' },

  { name: 'Vitamin B1 (Thiamine) Injection', dosageForm: I, drugClass: 'Vitamin', strength: '20 mg, 100 mg', pack: '100 Ampoules' },
  { name: 'Vitamin B6 (Pyridoxine) Injection', dosageForm: I, drugClass: 'Vitamin', strength: '100 mg', pack: '100 Ampoules' },
  { name: 'Vitamin B12 / Methylcobalamin Injection', dosageForm: I, drugClass: 'Vitamin', strength: '1000 mcg/mL', pack: '10x2 mL, 100 Ampoules' },
  { name: 'Vitamin B-Complex (B1+B6+B12) Injection', dosageForm: I, drugClass: 'Vitamin', strength: '3 mL Ampoule', pack: '10, 100 Ampoules' },
  { name: 'Vitamin E Injection', dosageForm: I, drugClass: 'Vitamin', strength: '10 mg/2 mL', pack: '10 Ampoules' },
  { name: 'Vitamin K1 Injection', dosageForm: I, drugClass: 'Vitamin', strength: '10 mg/mL', pack: '10, 100 Ampoules' },
  { name: 'Vitamin K3 Injection', dosageForm: I, drugClass: 'Vitamin', strength: '10 mg/mL', pack: '10 Ampoules' },

  { name: 'Calcium Gluconate 10% IV Injection', dosageForm: I, drugClass: 'Electrolyte', strength: '10% w/v (10 mL)', pack: '10x10 mL Ampoules' },
  { name: 'Magnesium Sulfate Injection', dosageForm: I, drugClass: 'Electrolyte', strength: '1 g/10 mL, 50% w/v', pack: '10x10 mL Ampoules' },
  { name: 'Potassium Chloride Concentrate IV Injection', dosageForm: I, drugClass: 'Electrolyte', strength: '7.5%, 15% w/v (10 mL)', pack: '10x10 mL Ampoules' },
  { name: 'Sodium Bicarbonate 8.4% IV Injection', dosageForm: I, drugClass: 'Electrolyte', strength: '8.4% w/v (10 mL)', pack: '10x10 mL Ampoules' },

  { name: 'Erythropoietin Injection', dosageForm: I, drugClass: 'Vaccine & Diluent', strength: '4000 IU / 1.0 mL', pack: 'Single Vial / PFS' },
  { name: 'Tetanus Antitoxin / Toxoid Injection', dosageForm: I, drugClass: 'Vaccine & Diluent', strength: '1500 IU / 0.75 mL', pack: 'Ampoule / Vial' },
  { name: 'Water for Injection (WFI)', dosageForm: I, drugClass: 'Vaccine & Diluent', strength: '5 mL, 10 mL, 20 mL', pack: '50x5 mL, 100x10 mL Ampoules' },

  // =========================================================
  // 4. LVP - LARGE VOLUME PARENTERALS (IV INFUSIONS)
  // =========================================================
  { name: 'Ciprofloxacin IV Infusion', dosageForm: L, drugClass: 'Antibacterial & Antimicrobial', strength: '200 mg/100 mL', pack: '100 mL Euro-Head LDPE Bottle' },
  { name: 'Fluconazole IV Infusion', dosageForm: L, drugClass: 'Antibacterial & Antimicrobial', strength: '200 mg/100 mL (2 mg/mL)', pack: '100 mL Euro-Head LDPE Bottle' },
  { name: 'Levofloxacin IV Infusion', dosageForm: L, drugClass: 'Antibacterial & Antimicrobial', strength: '500 mg/100 mL', pack: '100 mL Euro-Head LDPE Bottle' },
  { name: 'Metronidazole IV Infusion', dosageForm: L, drugClass: 'Antibacterial & Antimicrobial', strength: '500 mg/100 mL', pack: '100 mL Euro-Head LDPE Bottle' },
  { name: 'Ofloxacin IV Infusion', dosageForm: L, drugClass: 'Antibacterial & Antimicrobial', strength: '200 mg/100 mL', pack: '100 mL Euro-Head LDPE Bottle' },
  { name: 'Paracetamol IV Infusion', dosageForm: L, drugClass: 'Analgesic & Antipyretic', strength: '1000 mg/100 mL (1% w/v)', pack: '100 mL Glass / LDPE Bottle' },
  { name: 'Dextrose 5% IV Infusion', dosageForm: L, drugClass: 'IV Fluids & Electrolytes', strength: '5% w/v', pack: '500 mL, 1000 mL LDPE' },
  { name: 'DNS (Dextrose Normal Saline) IV Infusion', dosageForm: L, drugClass: 'IV Fluids & Electrolytes', strength: '5% + 0.9% w/v', pack: '500 mL, 1000 mL LDPE' },
  { name: 'Ringer Lactate IV Infusion', dosageForm: L, drugClass: 'IV Fluids & Electrolytes', strength: 'USP / BP', pack: '500 mL, 1000 mL LDPE' },
  { name: 'Sodium Chloride 0.9% IV Infusion', dosageForm: L, drugClass: 'IV Fluids & Electrolytes', strength: '0.9% w/v', pack: '100 mL, 500 mL, 1000 mL LDPE' },
  { name: 'Gelofusine / HES Plasma Expander Infusion', dosageForm: L, drugClass: 'Plasma Expander & Osmotic Diuretic', strength: '4% / 6% w/v', pack: '500 mL LDPE / Bag' },
  { name: 'Mannitol 20% IV Infusion', dosageForm: L, drugClass: 'Plasma Expander & Osmotic Diuretic', strength: '20% w/v', pack: '100 mL, 500 mL LDPE' },

  // =========================================================
  // 5. BETA-LACTAM PRODUCTS
  // =========================================================
  { name: 'Amoxicillin Capsules', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '250 mg, 500 mg', pack: '10x10 Blister' },
  { name: 'Amoxicillin Injection', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '500 mg, 1 g', pack: '50 Vials' },
  { name: 'Amoxicillin Oral Suspension', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '125 mg/5 mL, 250 mg/5 mL', pack: '60 mL Bottle' },
  { name: 'Amoxicillin & Potassium Clavulanate Tablets', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '375 mg, 625 mg, 1 g', pack: '1x6, 1x10, 2x7 Alu-Alu' },
  { name: 'Amoxicillin & Potassium Clavulanate Injection', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '300 mg, 1.2 g', pack: 'Vial + 5/10 mL WFI' },
  { name: 'Amoxicillin & Potassium Clavulanate Dry Syrup', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '125/31.25, 250/62.5, 400 mg/5 mL', pack: '30 mL, 60 mL Bottle' },
  { name: 'Ampicillin Capsules', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '250 mg, 500 mg', pack: '10x10 Blister' },
  { name: 'Ampicillin Injection', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '500 mg, 1 g', pack: '50 Vials' },
  { name: 'Ampicillin Oral Suspension', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '125 mg/5 mL, 250 mg/5 mL', pack: '60 mL Bottle' },
  { name: 'Benzyl Penicillin (Penicillin G / Crystaline) Injection', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '1 Mega, 2.4 Mega', pack: '50 Vials' },
  { name: 'Cloxacillin Injection', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '250 mg, 500 mg', pack: 'Sterile Vial' },
  { name: 'Flucloxacillin Capsules & Oral Powder', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '500 mg Cap | 250 mg/5 mL', pack: '2x10 Blister | 100 mL Bottle' },
  { name: 'Penicillin Procaine Injection', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '4 Mega', pack: '50 Vials' },
  { name: 'Piperacillin & Tazobactam Injection', dosageForm: B, drugClass: 'Penicillins & Beta-Lactamase Inhibitor Combinations', strength: '1.125 g, 2.25 g, 4.5 g', pack: 'Sterile Vial + WFI' },

  { name: 'Cefazolin Injection', dosageForm: B, drugClass: 'Cephalosporins', strength: '500 mg, 1 g', pack: '25, 50 Vials' },
  { name: 'Cefepime Injection with WFI', dosageForm: B, drugClass: 'Cephalosporins', strength: '1 g', pack: 'Vial + 10 mL WFI' },
  { name: 'Cefixime Tablets', dosageForm: B, drugClass: 'Cephalosporins', strength: '50, 100, 200, 400 mg', pack: '1x10, 4x10 Alu-Alu' },
  { name: 'Cefixime Dry Syrup / Suspension', dosageForm: B, drugClass: 'Cephalosporins', strength: '50 mg, 100 mg/5 mL', pack: '30 mL, 60 mL Bottle' },
  { name: 'Cefoperazone + Sulbactam Injection', dosageForm: B, drugClass: 'Cephalosporins', strength: '1 g, 2 g', pack: 'Single-Dose Sterile Vial' },
  { name: 'Cefotaxime Injection', dosageForm: B, drugClass: 'Cephalosporins', strength: '1 g', pack: '25 Ampoules / Vials' },
  { name: 'Cefpodoxime Proxetil Tablets', dosageForm: B, drugClass: 'Cephalosporins', strength: '50 mg, 100 mg, 200 mg', pack: '1x10 Alu-Alu' },
  { name: 'Cefpodoxime Proxetil Oral Suspension', dosageForm: B, drugClass: 'Cephalosporins', strength: '50 mg/5 mL', pack: '30 mL, 100 mL Bottle' },
  { name: 'Ceftazidime + Avibactam Injection', dosageForm: B, drugClass: 'Cephalosporins', strength: '2.5 g', pack: 'Single-Dose Sterile Vial' },
  { name: 'Ceftizoxime Injection', dosageForm: B, drugClass: 'Cephalosporins', strength: '1 g', pack: 'Vial + WFI' },
  { name: 'Ceftriaxone Injection', dosageForm: B, drugClass: 'Cephalosporins', strength: '250 mg, 500 mg, 1 g, 2 g', pack: 'Vial + WFI, 25/50 Vials' },
  { name: 'Ceftriaxone + Sulbactam Injection', dosageForm: B, drugClass: 'Cephalosporins', strength: '375 mg, 750 mg, 1.5 g', pack: 'Vial + WFI' },
  { name: 'Ceftriaxone + Tazobactam Injection', dosageForm: B, drugClass: 'Cephalosporins', strength: '281.25 mg, 562.5 mg, 1.125 g', pack: 'Vial + WFI' },
  { name: 'Cefuroxime Tablets', dosageForm: B, drugClass: 'Cephalosporins', strength: '250 mg, 500 mg', pack: '1x10 Alu-Alu' },
  { name: 'Cefuroxime Sodium Injection', dosageForm: B, drugClass: 'Cephalosporins', strength: '250 mg, 750 mg, 1.5 g', pack: 'Vial + 10 mL WFI' },
  { name: 'Cefuroxime Sodium & Sulbactam (Tab / Inj)', dosageForm: B, drugClass: 'Cephalosporins', strength: '375, 625 mg Tab | 1.125, 2.25 g Inj', pack: '1x10 Alu-Alu | Vial + WFI' },
  { name: 'Cefuroxime-CV (Clavulanate) Tab & Syrup', dosageForm: B, drugClass: 'Cephalosporins', strength: '375, 625 mg Tab | 125 mg/5 mL', pack: '1x10 Alu-Alu | 30 mL Bottle' },
  { name: 'Cephalexin (Cefalexin) Capsules & Tablets', dosageForm: B, drugClass: 'Cephalosporins', strength: '125, 250, 300, 500 mg', pack: '1x10, 5x10 Alu & Blister' },
  { name: 'Cephalexin Injection', dosageForm: B, drugClass: 'Cephalosporins', strength: '125 mg, 500 mg', pack: 'Vial + 10 mL WFI' },
  { name: 'Cephalexin Oral Suspension', dosageForm: B, drugClass: 'Cephalosporins', strength: '125 mg/5 mL, 250 mg/5 mL', pack: '60 mL Bottle' },

  { name: 'Imipenem + Cilastatin IV Injection', dosageForm: B, drugClass: 'Carbapenems', strength: '500 mg + 500 mg', pack: 'Sterile Vial + 10 mL WFI' },
  { name: 'Meropenem IV Injection', dosageForm: B, drugClass: 'Carbapenems', strength: '500 mg, 1 g', pack: 'Sterile Vial + WFI' },

  // =========================================================
  // 6. HORMONAL PRODUCTS
  // =========================================================
  { name: 'Hydroxyprogesterone Caproate Injection', dosageForm: H, drugClass: 'Progestogens', strength: '250 mg/mL, 500 mg/2 mL', pack: '1 mL, 2 mL Ampoule' },
  { name: 'Medroxyprogesterone Acetate Depot Injection', dosageForm: H, drugClass: 'Progestogens', strength: '150 mg/mL', pack: '1 mL Vial' },
  { name: 'Norethisterone Tablets', dosageForm: H, drugClass: 'Progestogens', strength: '5 mg', pack: '1x10 Alu-Alu, 10x10 Blister' },
  { name: 'Progesterone Natural Micronised (Tab / Softgel Cap)', dosageForm: H, drugClass: 'Progestogens', strength: '100 mg, 200 mg, 300 mg SR', pack: '1x10, 2x15 Blister' },
  { name: 'Progesterone Natural Micronised Injection', dosageForm: H, drugClass: 'Progestogens', strength: '100 mg/mL, 200 mg/2 mL', pack: 'Ampoule + Syringe' },
  { name: 'Levonorgestrel Emergency Tablets', dosageForm: H, drugClass: 'Contraceptives', strength: '1.5 mg', pack: '1x1, 1x1x10 Blister' },
  { name: 'Levonorgestrel & Ethinylestradiol Tablets', dosageForm: H, drugClass: 'Contraceptives', strength: '0.15 mg + 0.03 mg', pack: '1x21, 1x28 Blister' },
  { name: 'Estradiol Benzoate Injection', dosageForm: H, drugClass: 'Estrogen & Androgen', strength: '5 mg/mL', pack: '100 Ampoules' },
  { name: 'Estradiol Valerate Tablets', dosageForm: H, drugClass: 'Estrogen & Androgen', strength: '2 mg', pack: '1x28 Blister' },
  { name: 'Testosterone Injection / Tablets', dosageForm: H, drugClass: 'Estrogen & Androgen', strength: '250 mg/mL Inj | Oral Tab', pack: '5, 50 Ampoules' },
  { name: 'hCG Injection', dosageForm: H, drugClass: 'Oxytocic & Glycoprotein Hormones', strength: '5000 IU', pack: 'Vial + Diluent' },
  { name: 'Methylergometrine Injection', dosageForm: H, drugClass: 'Oxytocic & Glycoprotein Hormones', strength: '0.2 mg/mL', pack: '10x1 mL Ampoules' },
  { name: 'Oxytocin Injection', dosageForm: H, drugClass: 'Oxytocic & Glycoprotein Hormones', strength: '5 IU/mL, 10 IU/mL', pack: '10x1 mL, 100 Ampoules' },
  { name: 'Dexamethasone (Tab / Inj)', dosageForm: H, drugClass: 'Corticosteroids', strength: '0.5 mg, 4 mg Tab | 4 mg/mL Inj', pack: '10x10 Blister | 100 Ampoules' },
  { name: 'Hydrocortisone (Tab / Inj)', dosageForm: H, drugClass: 'Corticosteroids', strength: '10 mg, 20 mg Tab | 100 mg Vial', pack: '1x10 Blister | 25, 50 Vials' },
  { name: 'Methylprednisolone Injection', dosageForm: H, drugClass: 'Corticosteroids', strength: '40 mg, 125 mg', pack: 'Sterile Vial' },
  { name: 'Prednisolone Tablets', dosageForm: H, drugClass: 'Corticosteroids', strength: '5 mg, 10 mg, 20 mg', pack: '6x10, 10x10 Blister' },

  // =========================================================
  // 7. NUTRACEUTICALS & SUPPLEMENTS
  // =========================================================
  { name: 'Female Fertility Formula (DHEA SR + Melatonin + CoQ10)', dosageForm: N, drugClass: "Fertility & Women's Health", strength: '178 mg Complex', pack: '1x10 Blister' },
  { name: 'Female Fertility Support (CoQ10 + L-Arginine + Lycopene)', dosageForm: N, drugClass: "Fertility & Women's Health", strength: 'Multi-Nutrient', pack: '1x10 Alu-Alu' },
  { name: 'Folic Acid + Myo-Inositol + CoQ10 Sachets & Tablets', dosageForm: N, drugClass: "Fertility & Women's Health", strength: '2000 mg + 500 mcg + 100 mg', pack: '10x10 Blister / 10s Sachets' },
  { name: 'Male Fertility Support (CoQ10 + L-Arginine + Antioxidants)', dosageForm: N, drugClass: "Fertility & Women's Health", strength: 'Multi-Nutrient', pack: '1x10 Alu-Alu' },
  { name: 'Natural Menstrual Pain Relief Capsules', dosageForm: N, drugClass: "Fertility & Women's Health", strength: 'Herbal Complex', pack: '60 Capsules' },

  { name: 'Cod Liver Oil Capsules', dosageForm: N, drugClass: 'Omega / Liver / Cardiac Support', strength: '300 mg', pack: '10x10 Blister' },
  { name: 'Fish Oil Omega-3 Triple Strength Softgel', dosageForm: N, drugClass: 'Omega / Liver / Cardiac Support', strength: '1000 mg (EPA 550 / DHA 350 mg)', pack: '10x10, 3x10 Blister / Bottle' },
  { name: 'Omega 3 + Vitamin E Softgel Capsules', dosageForm: N, drugClass: 'Omega / Liver / Cardiac Support', strength: 'Standard USP', pack: '1x20, 60 Capsules' },
  { name: 'Omega 3/6/9 Softgel Capsules', dosageForm: N, drugClass: 'Omega / Liver / Cardiac Support', strength: 'Triple Complex', pack: '60 Capsules' },
  { name: 'Omega-3 + CoQ10 + Lycopene + L-Carnitine + Zinc Softgel', dosageForm: N, drugClass: 'Omega / Liver / Cardiac Support', strength: 'EPA/DHA Complex', pack: '1x10 Blister' },
  { name: 'Silymarin Capsules (Liver Support)', dosageForm: N, drugClass: 'Omega / Liver / Cardiac Support', strength: '140 mg', pack: '1x60 Pack' },
  { name: 'Silymarin + L-Ornithine + CoQ10 Softgel', dosageForm: N, drugClass: 'Omega / Liver / Cardiac Support', strength: '140 + 150 + 100 mg', pack: '10x10 Blister' },
  { name: 'Natural Herbal Liver Tonic', dosageForm: N, drugClass: 'Omega / Liver / Cardiac Support', strength: 'Herbal Extract', pack: '200 mL Bottle' },

  { name: 'Cyproheptadine + Multivitamin Tablets', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: '4 mg + Vitamins', pack: '1x10 Blister' },
  { name: 'L-Methylfolate + Methylcobalamin + Pyridoxal-5-Phosphate Tab', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: 'Active B-Complex', pack: '1x10 Alu-Alu' },
  { name: 'L-Methylfolate + Mecobalamin + P5P + DHA + Vitamin D3 Tab', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: 'Prenatal Multi', pack: '1x10 Blister' },
  { name: 'Multivitamin & Minerals with Aloe Vera & Ginseng Cap', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: '22 Essential Nutrients', pack: '2x15, 3x10 Blister' },
  { name: 'Multivitamin + Multimineral Tablets / Capsules', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: 'Balanced Daily Formula', pack: '3x10, 10x10 Blister' },
  { name: 'Multivitamin + Multimineral + Ginseng Softgels & Gummies', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: '22 Essential Vitamins & Minerals', pack: '10x10 Blister / 30s & 60s Jar' },
  { name: 'Neurobion (Vitamin B1 + B6 + B12) Tablets', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: 'B1 + B6 + B12', pack: '10x10 Blister' },
  { name: 'Probiotic 16-Strain + Prebiotic Zero-Sugar Gummies', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: '2 Billion CFU + FOS 100 mg', pack: '30 / 60 Gummies Jar' },
  { name: 'Vitamin B Complex + Cyproheptadine Capsules', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: '200 mg Complex', pack: '1x10 Blister' },
  { name: 'Vitamin B Complex Tablets', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: 'B1/B2/B3/B6/B12', pack: '10x10 Blister' },
  { name: 'Vitamin C + Vitamin D3 + Zinc Sugar-Free Chewable Tab', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: 'Orange Flavor', pack: '30 Tablets' },
  { name: 'Vitamin C + Zinc Effervescent Tablets (Orange)', dosageForm: N, drugClass: 'Multivitamins & Minerals', strength: '1000 mg', pack: '2x10 Tube' },

  { name: 'Biotin Tablets', dosageForm: N, drugClass: 'Single Vitamins', strength: '10 mg', pack: '10x10, 60s Jar' },
  { name: 'Vitamin A Capsules', dosageForm: N, drugClass: 'Single Vitamins', strength: '10,000 IU', pack: '10x10 Blister' },
  { name: 'Vitamin B1 (Thiamine) Tablets', dosageForm: N, drugClass: 'Single Vitamins', strength: '100 mg', pack: '10x10 Blister' },
  { name: 'Vitamin B6 (Pyridoxine) Tablets', dosageForm: N, drugClass: 'Single Vitamins', strength: '100 mg', pack: '10x10 Blister' },
  { name: 'Vitamin C Chewable Tablets (Orange / Lemon)', dosageForm: N, drugClass: 'Single Vitamins', strength: '500 mg', pack: '10x10 Blister / 60s Jar' },
  { name: 'Vitamin C Effervescent Tablets', dosageForm: N, drugClass: 'Single Vitamins', strength: '500 mg, 1000 mg', pack: '20s Tube' },
  { name: 'Vitamin D3 (Cholecalciferol) Tablets / Softgel', dosageForm: N, drugClass: 'Single Vitamins', strength: '60,000 IU', pack: '1x4, 10x10 Blister' },
  { name: 'Vitamin E Capsules', dosageForm: N, drugClass: 'Single Vitamins', strength: '200 mg, 400 mg', pack: '10x10 Blister' },

  { name: 'Calcium + Vitamin D Tablets', dosageForm: N, drugClass: 'Minerals & Haematinics', strength: '250 mg / 500 mg', pack: '10x15 Blister' },
  { name: 'Ferrous Ascorbate + Folic Acid + Zinc (Haematinic)', dosageForm: N, drugClass: 'Minerals & Haematinics', strength: '100 mg + 1.5 mg + 22.5 mg', pack: '10x10 Blister / 200 mL Syrup' },
  { name: 'Ferrous Sulphate Tablets', dosageForm: N, drugClass: 'Minerals & Haematinics', strength: '200 mg', pack: '10x10 Blister' },
  { name: 'Ferrous Sulphate + Folic Acid Tablets', dosageForm: N, drugClass: 'Minerals & Haematinics', strength: '200 mg + 0.4 mg', pack: '10x10 Blister' },
  { name: 'Haematinic Chewable Tablets (Chocolate / Lemon / Orange)', dosageForm: N, drugClass: 'Minerals & Haematinics', strength: 'Iron + Folate', pack: '3x10 Blister' },

  { name: 'Melatonin + Ashwagandha Sleep Gummies', dosageForm: N, drugClass: 'Herbal / Protein & Wellness', strength: '4 mg, 6 mg', pack: '30 / 60 Gummies Jar' },
  { name: 'Natural Honey Cough Relief Dietary Supplement', dosageForm: N, drugClass: 'Herbal / Protein & Wellness', strength: 'Herbal Honey Base', pack: '100 mL Bottle' },
  { name: 'Natural Slimming Diet Supplement Tablets', dosageForm: N, drugClass: 'Herbal / Protein & Wellness', strength: 'Botanical Extract', pack: '60 Tablets' },
  { name: 'Protein Powder Supplement (Bulk Tin)', dosageForm: N, drugClass: 'Herbal / Protein & Wellness', strength: '3 kg, 5 kg', pack: 'Export Tin Pack' },
  { name: 'Protein Powder Supplement (Strawberry / Vanilla)', dosageForm: N, drugClass: 'Herbal / Protein & Wellness', strength: '300 g', pack: 'Retail Jar' },

  // =========================================================
  // 8. ORAL LIQUIDS (SYRUPS, SUSPENSIONS & ORAL DROPS)
  // =========================================================
  { name: 'Azithromycin Oral Suspension', dosageForm: O, drugClass: 'Antibacterial', strength: '100 mg/5 mL, 200 mg/5 mL', pack: '15 mL, 30 mL Bottle' },
  { name: 'Chloramphenicol Oral Suspension', dosageForm: O, drugClass: 'Antibacterial', strength: '125 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Ciprofloxacin Oral Suspension (Plain / Strawberry)', dosageForm: O, drugClass: 'Antibacterial', strength: '250 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Clarithromycin Oral Syrup', dosageForm: O, drugClass: 'Antibacterial', strength: '125 mg/5 mL', pack: '30 mL Bottle' },
  { name: 'Co-Trimoxazole Oral Suspension / Syrup', dosageForm: O, drugClass: 'Antibacterial', strength: '240 mg/5 mL', pack: '60 mL, 100 mL Bottle' },
  { name: 'Erythromycin Oral Suspension', dosageForm: O, drugClass: 'Antibacterial', strength: '150 mg, 250 mg/5 mL', pack: '60 mL, 100 mL Bottle' },
  { name: 'Metronidazole Oral Suspension (Standard / Forte)', dosageForm: O, drugClass: 'Antibacterial', strength: '200 mg/5 mL, 250 mg/5 mL', pack: '60 mL, 100 mL Bottle' },
  { name: 'Nalidixic Acid Oral Suspension', dosageForm: O, drugClass: 'Antibacterial', strength: '300 mg/5 mL', pack: '60 mL Bottle' },
  { name: 'Norfloxacin + Metronidazole Syrup', dosageForm: O, drugClass: 'Antibacterial', strength: 'Standard Combination', pack: '60 mL Bottle' },
  { name: 'Ofloxacin Oral Suspension', dosageForm: O, drugClass: 'Antibacterial', strength: '50 mg/5 mL, 100 mg/5 mL', pack: '60 mL Bottle' },
  { name: 'Ofloxacin + Ornidazole Syrup', dosageForm: O, drugClass: 'Antibacterial', strength: '50 mg + 125 mg/5 mL', pack: '60 mL Bottle' },

  { name: 'Artemether + Lumefantrine Dry Suspension', dosageForm: O, drugClass: 'Antimalarial', strength: '20/120 mg, 40/240 mg per 5 mL', pack: '30 mL, 60 mL Bottle with Dropper' },
  { name: 'Dihydroartemisinin + Piperaquine Oral Suspension', dosageForm: O, drugClass: 'Antimalarial', strength: '20 mg + 160 mg', pack: '60 mL Bottle' },
  { name: 'Quinine Syrup', dosageForm: O, drugClass: 'Antimalarial', strength: '100 mg/5 mL', pack: '100 mL Bottle' },

  { name: 'Albendazole Oral Suspension', dosageForm: O, drugClass: 'Anthelmintic', strength: '200 mg/5 mL, 400 mg/10 mL', pack: '10 mL, 20 mL Bottle' },
  { name: 'Albendazole + Ivermectin Syrup', dosageForm: O, drugClass: 'Anthelmintic', strength: '200 mg/5 mL + 1.5 mg', pack: '10 mL Bottle' },
  { name: 'Mebendazole Syrup', dosageForm: O, drugClass: 'Anthelmintic', strength: '100 mg/5 mL', pack: '30 mL Bottle' },
  { name: 'Pyrantel Pamoate Oral Suspension', dosageForm: O, drugClass: 'Anthelmintic', strength: '250 mg/5 mL', pack: '15 mL Bottle' },

  { name: 'Nystatin / Fluconazole Oral Suspension', dosageForm: O, drugClass: 'Antifungal', strength: '100,000 IU/mL | 50 mg/5 mL', pack: '30 mL Bottle with Dropper' },

  { name: 'Aceclofenac + Paracetamol Suspension / Syrup', dosageForm: O, drugClass: 'Pain & Fever', strength: '50 mg + 125 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Dipyrone Monohydrate Oral Solution / Drops', dosageForm: O, drugClass: 'Pain & Fever', strength: '500 mg/mL', pack: '10 mL, 100 mL Bottle' },
  { name: 'Ibuprofen Oral Suspension', dosageForm: O, drugClass: 'Pain & Fever', strength: '100 mg/5 mL', pack: '60 mL, 100 mL Bottle' },
  { name: 'Ibuprofen + Paracetamol Suspension / Syrup', dosageForm: O, drugClass: 'Pain & Fever', strength: '100 mg + 162.5 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Mefenamic Acid + Paracetamol Suspension / Syrup', dosageForm: O, drugClass: 'Pain & Fever', strength: '50 mg + 125 mg/5 mL', pack: '60 mL, 100 mL Bottle' },
  { name: 'Paracetamol Oral Drops', dosageForm: O, drugClass: 'Pain & Fever', strength: '100 mg/mL', pack: '15 mL Dropper Bottle' },
  { name: 'Paracetamol Paediatric Syrup & Suspension', dosageForm: O, drugClass: 'Pain & Fever', strength: '120 mg/5 mL, 250 mg/5 mL', pack: '60 mL, 100 mL Amber Bottle' },
  { name: 'Paracetamol + Vitamin C Syrup', dosageForm: O, drugClass: 'Pain & Fever', strength: 'Combination', pack: '100 mL Bottle' },

  { name: 'Ambroxol Syrup (Child / Adult)', dosageForm: O, drugClass: 'Cough / Cold / Respiratory', strength: '15 mg/5 mL, 30 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Anti-Cough & Menthol Expectorant Syrup', dosageForm: O, drugClass: 'Cough / Cold / Respiratory', strength: 'Herbal / Mentholated', pack: '100 mL Bottle / 10x7 mL Sachets' },
  { name: 'Antigripal Cold & Flu Syrup', dosageForm: O, drugClass: 'Cough / Cold / Respiratory', strength: 'Combination', pack: '100 mL Bottle' },
  { name: 'Bromhexine Expectorant Syrup (Child / Adult)', dosageForm: O, drugClass: 'Cough / Cold / Respiratory', strength: '0.8 mg/mL, 1.6 mg/mL, 4 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Carbocisteine Syrup (Child 2% / Adult 5%)', dosageForm: O, drugClass: 'Cough / Cold / Respiratory', strength: '2%, 5%', pack: '100 mL Bottle' },
  { name: 'Dextromethorphan + Ambroxol + Salbutamol Cough Syrup', dosageForm: O, drugClass: 'Cough / Cold / Respiratory', strength: '10/15/2 mg per 5 mL', pack: '60 mL, 100 mL Bottle' },
  { name: 'Natural Herbal Cough Syrup', dosageForm: O, drugClass: 'Cough / Cold / Respiratory', strength: 'Standard Herbal', pack: '100 mL, 1000 mL Bottle' },
  { name: 'Salbutamol Syrup', dosageForm: O, drugClass: 'Cough / Cold / Respiratory', strength: '2 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Salbutamol + Bromhexine Syrup', dosageForm: O, drugClass: 'Cough / Cold / Respiratory', strength: '2 mg + 4 mg/5 mL', pack: '60 mL Bottle' },

  { name: 'Cetirizine / Levocetirizine Oral Syrup & Solution', dosageForm: O, drugClass: 'Antihistamine', strength: '5 mg/5 mL | 1 mg/mL | 2.5 mg/5 mL', pack: '60 mL, 100 mL Bottle' },
  { name: 'Chlorpheniramine Maleate Syrup', dosageForm: O, drugClass: 'Antihistamine', strength: '2 mg, 4 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Cyproheptadine Syrup (Plain / Lysine & Vitamins)', dosageForm: O, drugClass: 'Antihistamine', strength: '2 mg/5 mL', pack: '100 mL, 200 mL Bottle' },
  { name: 'Desloratadine Syrup', dosageForm: O, drugClass: 'Antihistamine', strength: '2.5 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Hydroxyzine Syrup', dosageForm: O, drugClass: 'Antihistamine', strength: '2 mg/mL', pack: '100 mL Bottle' },
  { name: 'Loratadine Syrup', dosageForm: O, drugClass: 'Antihistamine', strength: '5 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Promethazine Expectorant / Plain Syrup', dosageForm: O, drugClass: 'Antihistamine', strength: '5 mg/5 mL', pack: '100 mL Bottle' },

  { name: 'Antacid & Anti-Flatulent Oral Suspension (Mint / Choc)', dosageForm: O, drugClass: 'Gastrointestinal', strength: 'Simethicone + Al/Mg Hydroxide', pack: '100 mL, 200 mL Bottle' },
  { name: 'Dimethicone / Simethicone Oral Drops', dosageForm: O, drugClass: 'Gastrointestinal', strength: '40 mg, 100 mg/mL', pack: '25 mL Dropper Bottle' },
  { name: 'Domperidone Oral Suspension', dosageForm: O, drugClass: 'Gastrointestinal', strength: '1 mg/mL', pack: '100 mL Bottle' },
  { name: 'Lactulose Solution USP', dosageForm: O, drugClass: 'Gastrointestinal', strength: '10 g/15 mL (667 mg/mL)', pack: '100 mL, 200 mL Bottle' },
  { name: 'Metoclopramide Syrup', dosageForm: O, drugClass: 'Gastrointestinal', strength: '5 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Milk of Magnesia Suspension', dosageForm: O, drugClass: 'Gastrointestinal', strength: 'USP Standard', pack: '200 mL Bottle' },
  { name: 'Ondansetron Oral Solution', dosageForm: O, drugClass: 'Gastrointestinal', strength: '2 mg/5 mL', pack: '30 mL Bottle' },
  { name: 'Zinc Oral Solution', dosageForm: O, drugClass: 'Gastrointestinal', strength: '20 mg/5 mL', pack: '100 mL, 200 mL Bottle' },

  { name: 'Carbamazepine Oral Syrup', dosageForm: O, drugClass: 'Anticonvulsant', strength: '100 mg/5 mL', pack: '100 mL Bottle' },
  { name: 'Sodium Valproate Oral Solution / Syrup', dosageForm: O, drugClass: 'Anticonvulsant', strength: '40 mg/mL, 200 mg/5 mL', pack: '100 mL, 200 mL Amber Bottle' },

  { name: 'Haematinic with Zinc Syrup', dosageForm: O, drugClass: 'Vitamins & Wellness Liquids', strength: 'Iron + Folate + Zinc', pack: '200 mL Bottle' },
  { name: 'Immunity Support Natural Syrup', dosageForm: O, drugClass: 'Vitamins & Wellness Liquids', strength: 'Herbal Blend', pack: '200 mL Bottle' },
  { name: 'Kidney Support Natural Herbal Syrup', dosageForm: O, drugClass: 'Vitamins & Wellness Liquids', strength: 'Herbal Extract', pack: '200 mL Bottle' },
  { name: 'Multivitamin & Minerals Oral Drops (Plain / Sugar-Free)', dosageForm: O, drugClass: 'Vitamins & Wellness Liquids', strength: 'Paediatric Drop', pack: '30 mL Dropper Bottle' },
  { name: 'Multivitamin, Minerals & Proteins Syrup', dosageForm: O, drugClass: 'Vitamins & Wellness Liquids', strength: 'Daily Complete', pack: '100 mL, 200 mL Bottle' },
  { name: 'Vitamin B1 + B6 + B12 (B-Complex) Syrup', dosageForm: O, drugClass: 'Vitamins & Wellness Liquids', strength: 'Standard Export', pack: '100 mL, 200 mL Bottle' },
  { name: 'Vitamin B6 / B12 Syrup', dosageForm: O, drugClass: 'Vitamins & Wellness Liquids', strength: 'Standard Export', pack: '100 mL Bottle' },
  { name: 'Vitamin C Oral Drops & Syrup (Orange)', dosageForm: O, drugClass: 'Vitamins & Wellness Liquids', strength: '15 mL Drops | 100, 200 mL Syrup', pack: 'Bottle' },

  // =========================================================
  // 9. TOPICAL PRODUCTS (CREAMS, GELS, OINTMENTS & LOTIONS)
  // =========================================================
  { name: 'Benzatol Cream', dosageForm: TP, drugClass: 'Topical Antibacterial & Burns', strength: '30 g, 50 g', pack: '1 Unit Tube' },
  { name: 'Clindamycin + Nicotinamide Gel (Acne)', dosageForm: TP, drugClass: 'Topical Antibacterial & Burns', strength: '1% + 4% w/w', pack: '20 g Tube' },
  { name: 'Gentamicin Cream', dosageForm: TP, drugClass: 'Topical Antibacterial & Burns', strength: '0.1% w/w', pack: '20 g Tube' },
  { name: 'Mupirocin / Fusidic Acid Cream', dosageForm: TP, drugClass: 'Topical Antibacterial & Burns', strength: '2% w/w', pack: '15 g, 30 g Tube' },
  { name: 'Neomycin + Bacitracin Cream & Ointment', dosageForm: TP, drugClass: 'Topical Antibacterial & Burns', strength: 'Standard BP/USP', pack: '15 g Tube' },
  { name: 'Neomycin Cream', dosageForm: TP, drugClass: 'Topical Antibacterial & Burns', strength: '0.5% w/w', pack: '15 g Tube' },
  { name: 'Nitrofurazone Cream', dosageForm: TP, drugClass: 'Topical Antibacterial & Burns', strength: '0.2% w/w', pack: '50 g Tube / Jar' },
  { name: 'Silver Sulfadiazine Cream (Burns)', dosageForm: TP, drugClass: 'Topical Antibacterial & Burns', strength: '1% w/w', pack: '50 g, 500 g Tube / Jar' },

  { name: 'Clotrimazole Cream', dosageForm: TP, drugClass: 'Topical Antifungal', strength: '1% w/w', pack: '15 g, 30 g Laminated Tube' },
  { name: 'Clotrimazole + Betamethasone + Neomycin Cream', dosageForm: TP, drugClass: 'Topical Antifungal', strength: '15 g, 30 g', pack: '1 Unit, 10 Units' },
  { name: 'Griseofulvin Cream', dosageForm: TP, drugClass: 'Topical Antifungal', strength: '30 g', pack: '1 Unit Tube' },
  { name: 'Ketoconazole Cream', dosageForm: TP, drugClass: 'Topical Antifungal', strength: '2% w/w', pack: '15 g, 30 g Tube' },
  { name: 'Miconazole + Clobetasol + Gentamicin Cream & Ointment', dosageForm: TP, drugClass: 'Topical Antifungal', strength: '30 g', pack: '1 Unit Tube' },
  { name: 'Nystatin Cream', dosageForm: TP, drugClass: 'Topical Antifungal', strength: '100,000 IU/g', pack: '20 g Tube' },
  { name: 'Terbinafine Cream', dosageForm: TP, drugClass: 'Topical Antifungal', strength: '1% w/w', pack: '15 g, 30 g Tube' },

  { name: 'Betamethasone Dipropionate Cream', dosageForm: TP, drugClass: 'Topical Corticosteroids', strength: '0.05% w/w', pack: '30 g Tube' },
  { name: 'Betamethasone + Tolnaftate + Iodochlorhydroxyquinoline + Gentamicin Cream', dosageForm: TP, drugClass: 'Topical Corticosteroids', strength: '30 g', pack: '1 Unit Tube' },
  { name: 'Clobetasol Propionate Cream', dosageForm: TP, drugClass: 'Topical Corticosteroids', strength: '0.05% w/w', pack: '15 g, 30 g Tube' },
  { name: 'Dexamethasone Cream', dosageForm: TP, drugClass: 'Topical Corticosteroids', strength: '0.1% w/w', pack: '20 g Tube' },
  { name: 'Hydrocortisone Cream', dosageForm: TP, drugClass: 'Topical Corticosteroids', strength: '1% w/w', pack: '15 g Tube' },
  { name: 'Mometasone Furoate + Hydroquinone + Tretinoin Cream', dosageForm: TP, drugClass: 'Topical Corticosteroids', strength: '30 g', pack: '1 Unit Tube' },

  { name: 'Aciclovir Topical Cream', dosageForm: TP, drugClass: 'Topical Antiviral', strength: '5% w/w', pack: '5 g, 10 g, 15 g Tube' },

  { name: 'Analgesic Mouth Ulcer Gel', dosageForm: TP, drugClass: 'Topical Pain Relief', strength: '10 g', pack: '1 Unit Tube' },
  { name: 'Diclofenac Diethylamine Gel', dosageForm: TP, drugClass: 'Topical Pain Relief', strength: '1.16% / 2.32% w/w', pack: '30 g, 50 g, 100 g Tube' },
  { name: 'Diclofenac + Linseed Oil + Methyl Salicylate + Menthol Spray', dosageForm: TP, drugClass: 'Topical Pain Relief', strength: '1.16%/3%/10%/5%', pack: '55 g Aerosol Spray' },
  { name: 'Hemorrhoid Cream', dosageForm: TP, drugClass: 'Topical Pain Relief', strength: '30 g', pack: '10 Units Tube' },
  { name: 'Ibuprofen Gel', dosageForm: TP, drugClass: 'Topical Pain Relief', strength: '50 mg/g (5%)', pack: '30 g, 50 g Tube' },
  { name: 'Lidocaine Gel', dosageForm: TP, drugClass: 'Topical Pain Relief', strength: '2% w/w', pack: '30 g, 50 g Tube' },
  { name: 'Nimesulide Gel', dosageForm: TP, drugClass: 'Topical Pain Relief', strength: '2% w/w', pack: '30 g Tube' },
  { name: 'Vapour Rub Balm', dosageForm: TP, drugClass: 'Topical Pain Relief', strength: '5 mL, 25 g', pack: '1, 50 Units Jar' },

  { name: 'Benzyl Benzoate Topical Liquid / Lotion', dosageForm: TP, drugClass: 'Scabies / Lice / Parasitic', strength: '25% w/v', pack: '100 mL Bottle' },
  { name: 'Mosquito Repellent Cream', dosageForm: TP, drugClass: 'Scabies / Lice / Parasitic', strength: '50 g', pack: '1 Unit Tube' },
  { name: 'Permethrin Lotion & Cream', dosageForm: TP, drugClass: 'Scabies / Lice / Parasitic', strength: '5% w/w', pack: '30 g Tube / 50 mL Bottle' },
  { name: 'Sulfur Ointment (Scabicidal & Parasiticidal)', dosageForm: TP, drugClass: 'Scabies / Lice / Parasitic', strength: '30 g', pack: '1 Unit Tube / Jar' },

  { name: 'Calamine Lotion with Bentonite & Zinc Oxide', dosageForm: TP, drugClass: 'Antiseptics & Skin Protectants', strength: '100 mL', pack: '1 Unit Bottle' },
  { name: 'Gentian Violet Solution', dosageForm: TP, drugClass: 'Antiseptics & Skin Protectants', strength: '1% w/v', pack: '30 mL Bottle' },
  { name: 'Herbal Acne Relief Cream', dosageForm: TP, drugClass: 'Antiseptics & Skin Protectants', strength: '25 g', pack: '1 Unit Tube' },
  { name: 'Lugol Iodine Solution', dosageForm: TP, drugClass: 'Antiseptics & Skin Protectants', strength: '5% w/v', pack: '500 mL Bottle' },
  { name: 'Nappy Rash Barrier Cream', dosageForm: TP, drugClass: 'Antiseptics & Skin Protectants', strength: '100 g', pack: '1 Unit Tube' },
  { name: 'Povidone-Iodine Ointment, Cream & Solution', dosageForm: TP, drugClass: 'Antiseptics & Skin Protectants', strength: '5% w/w | 10% w/v', pack: '15 g, 30 g Tube / 100, 500 mL Bottle' },
  { name: 'Promethazine Hydrochloride Cream', dosageForm: TP, drugClass: 'Antiseptics & Skin Protectants', strength: '2% w/w', pack: '20 g, 60 g Tube' },
  { name: 'Shewash Intimate Hygiene Liquid Wash (pH 3.5)', dosageForm: TP, drugClass: 'Antiseptics & Skin Protectants', strength: 'Lactic Acid + Tea Tree Oil', pack: '100 mL Retail Bottle' },
  { name: 'Stretch Mark Care Cream', dosageForm: TP, drugClass: 'Antiseptics & Skin Protectants', strength: 'Standard Retail', pack: '1 Unit Tube' },
  { name: 'Zinc Oxide Cream & Ointment', dosageForm: TP, drugClass: 'Antiseptics & Skin Protectants', strength: '50 g, 100 g', pack: '1 Unit Tube / Jar' },

  // =========================================================
  // 10. EYE, EAR & NASAL PREPARATIONS
  // =========================================================
  { name: 'Chloramphenicol Eye/Ear Drops', dosageForm: E, drugClass: 'Antibacterial Eye/Ear Drops & Ointment', strength: '0.5% w/v', pack: '10 mL Sterile Dropper' },
  { name: 'Ciprofloxacin Eye/Ear Drops', dosageForm: E, drugClass: 'Antibacterial Eye/Ear Drops & Ointment', strength: '0.3% w/v', pack: '5 mL, 10 mL Sterile Dropper' },
  { name: 'Gentamicin Eye/Ear Drops', dosageForm: E, drugClass: 'Antibacterial Eye/Ear Drops & Ointment', strength: '0.3% w/v', pack: '10 mL Sterile Dropper' },
  { name: 'Moxifloxacin / Ofloxacin Eye/Ear Drops', dosageForm: E, drugClass: 'Antibacterial Eye/Ear Drops & Ointment', strength: '0.5% w/v | 0.3% w/v', pack: '5 mL, 10 mL Sterile Dropper' },
  { name: 'Tetracycline Ophthalmic Ointment', dosageForm: E, drugClass: 'Antibacterial Eye/Ear Drops & Ointment', strength: '1% w/w', pack: '5 g, 10 g Tube' },
  { name: 'Tobramycin Eye Drops', dosageForm: E, drugClass: 'Antibacterial Eye/Ear Drops & Ointment', strength: '3 mg/mL (0.3%)', pack: '5 mL Sterile Dropper' },

  { name: 'Gentamicin + Dexamethasone Eye/Ear Drops', dosageForm: E, drugClass: 'Antibiotic + Steroid Combination', strength: '0.3% + 0.1% w/v', pack: '10 mL Sterile Dropper' },
  { name: 'Neomycin + Dexamethasone Eye Drops', dosageForm: E, drugClass: 'Antibiotic + Steroid Combination', strength: '0.35% + 0.1% w/v', pack: '10 mL Sterile Dropper' },
  { name: 'Tobramycin + Dexamethasone Eye Drops', dosageForm: E, drugClass: 'Antibiotic + Steroid Combination', strength: '0.3% + 0.1% w/v', pack: '5 mL, 10 mL Sterile Dropper' },

  { name: 'Dexamethasone Sodium Phosphate Eye Drops', dosageForm: E, drugClass: 'Anti-Inflammatory', strength: '0.1% w/v', pack: '10 mL Sterile Dropper' },
  { name: 'Diclofenac Eye Drops', dosageForm: E, drugClass: 'Anti-Inflammatory', strength: '1 mg/mL (0.1%)', pack: '5 mL Sterile Dropper' },
  { name: 'Ketorolac Tromethamine Eye Drops', dosageForm: E, drugClass: 'Anti-Inflammatory', strength: '0.5% w/v', pack: '5 mL Sterile Dropper' },
  { name: 'Nepafenac / Fluorometholone Eye Drops', dosageForm: E, drugClass: 'Anti-Inflammatory', strength: '0.1% w/v', pack: '5 mL Sterile Dropper' },
  { name: 'Prednisolone Eye Drops', dosageForm: E, drugClass: 'Anti-Inflammatory', strength: '1% w/v', pack: '10 mL Sterile Dropper' },

  { name: 'Dorzolamide 2% + Timolol 0.5% Eye Drops', dosageForm: E, drugClass: 'Glaucoma', strength: '2% + 0.5% w/v', pack: '5 mL Sterile Dropper' },
  { name: 'Timolol Maleate Ophthalmic Solution', dosageForm: E, drugClass: 'Glaucoma', strength: '0.5% w/v', pack: '5 mL Sterile Dropper' },

  { name: 'Atropine Sulfate Eye Drops', dosageForm: E, drugClass: 'Mydriatic & Cycloplegic', strength: '1% w/v', pack: '10 mL Sterile Dropper' },
  { name: 'Cyclopentolate Eye Drops', dosageForm: E, drugClass: 'Mydriatic & Cycloplegic', strength: '1% w/v', pack: '5 mL Sterile Dropper' },
  { name: 'Tropicamide / Phenylephrine Eye Drops', dosageForm: E, drugClass: 'Mydriatic & Cycloplegic', strength: '1% w/v | 0.8% + 5%', pack: '5 mL, 10 mL Sterile Dropper' },

  { name: 'Carboxymethylcellulose (Carmellose) Eye Drops', dosageForm: E, drugClass: 'Lubricant', strength: '0.5% / 1.0% w/v', pack: '10 mL Sterile Dropper' },
  { name: 'Hypromellose Eye Drops', dosageForm: E, drugClass: 'Lubricant', strength: '0.3% w/v', pack: '10 mL Sterile Dropper' },
  { name: 'Sodium Chloride Ophthalmic Solution USP', dosageForm: E, drugClass: 'Lubricant', strength: '5% w/v', pack: '10 mL Sterile Dropper' },

  { name: 'Xylometazoline / Oxymetazoline Nasal Drops (Adult / Infant)', dosageForm: E, drugClass: 'Nasal Drops', strength: '0.05%, 0.1% | 0.9% Saline', pack: '10 mL, 15 mL Dropper / Spray' },

  // =========================================================
  // 11. SUPPOSITORIES & VAGINAL PRODUCTS
  // =========================================================
  { name: 'Clindamycin + Clotrimazole + Metronidazole Vaginal Ovules', dosageForm: SV, drugClass: 'Vaginal Pessaries & Creams', strength: '100/100/100 mg', pack: '1x7 Ovules' },
  { name: 'Clotrimazole Vaginal Pessaries / Ovules & Gel', dosageForm: SV, drugClass: 'Vaginal Pessaries & Creams', strength: '100 mg, 500 mg | 30 g Gel', pack: '1x6, 1x7 + Applicator' },
  { name: 'Herbal Vaginal Care & Tightening Gel', dosageForm: SV, drugClass: 'Vaginal Pessaries & Creams', strength: '50 g', pack: '1 Unit Tube' },
  { name: 'Lubricating Gel for Vaginal Dryness', dosageForm: SV, drugClass: 'Vaginal Pessaries & Creams', strength: '40 g', pack: '1 Unit Tube' },
  { name: 'Metronidazole Vaginal Capsules', dosageForm: SV, drugClass: 'Vaginal Pessaries & Creams', strength: '500 mg', pack: '1x6 Pack' },
  { name: 'Metronidazole + Miconazole Vaginal Pessaries', dosageForm: SV, drugClass: 'Vaginal Pessaries & Creams', strength: '500 mg + 100 mg', pack: '1x6, 1x7 + Applicator' },
  { name: 'Nystatin Vaginal Cream with Applicator', dosageForm: SV, drugClass: 'Vaginal Pessaries & Creams', strength: '100,000 IU / 15 g', pack: '1 Unit + Applicator' },
  { name: 'Povidone-Iodine Vaginal Solution (with Applicator)', dosageForm: SV, drugClass: 'Vaginal Pessaries & Creams', strength: '10% w/v', pack: '125 mL, 200 mL Bottle' },

  { name: 'Bisacodyl Rectal Suppositories', dosageForm: SV, drugClass: 'Rectal Suppositories', strength: '10 mg', pack: '2x5 PVC/PE Strip' },
  { name: 'Diclofenac Sodium Rectal Suppositories', dosageForm: SV, drugClass: 'Rectal Suppositories', strength: '12.5–100 mg', pack: '2x5 PVC/PE Strip' },
  { name: 'Glycerin Suppositories (Children)', dosageForm: SV, drugClass: 'Rectal Suppositories', strength: 'Paediatric', pack: '10 Units' },
  { name: 'Hemorrhoid Rectal Suppositories', dosageForm: SV, drugClass: 'Rectal Suppositories', strength: 'Standard Export', pack: '2x5 PVC/PE Strip' },
  { name: 'Indomethacin Rectal Suppositories', dosageForm: SV, drugClass: 'Rectal Suppositories', strength: '100 mg', pack: '2x5 PVC/PE Strip' },
  { name: 'Paracetamol Rectal Suppositories', dosageForm: SV, drugClass: 'Rectal Suppositories', strength: '125 mg, 250 mg, 500 mg', pack: '2x5 PVC/PE Strip' },

  // =========================================================
  // 12. MEDICAL DISPOSABLES & SURGICAL SUPPLIES
  // =========================================================
  // IV Cannulas, Infusion & Transfusion
  { name: 'Blood Bag (Single & Double)', dosageForm: M, drugClass: 'IV Cannulas & Infusion Sets', strength: '450 mL', pack: '1x10 Single / 1x6 Double' },
  { name: 'Blood Transfusion (BT) Set', dosageForm: M, drugClass: 'IV Cannulas & Infusion Sets', strength: 'Standard Sterile', pack: '25, 50 Units' },
  { name: 'IV Cannula with Wings & Injection Port (14G–26G)', dosageForm: M, drugClass: 'IV Cannulas & Infusion Sets', strength: '14G–26G Color-Coded', pack: '100 pcs Blister Box' },
  { name: 'IV Infusion Set', dosageForm: M, drugClass: 'IV Cannulas & Infusion Sets', strength: 'Standard Sterile', pack: '25, 50 Units' },
  { name: 'Scalp Vein Set (21G / 23G)', dosageForm: M, drugClass: 'IV Cannulas & Infusion Sets', strength: '21G, 23G', pack: '100 Units' },
  { name: 'Three-Way Extension Tubing', dosageForm: M, drugClass: 'IV Cannulas & Infusion Sets', strength: 'Standard Sterile', pack: '50 Units' },
  { name: 'Three-Way Stopcock', dosageForm: M, drugClass: 'IV Cannulas & Infusion Sets', strength: 'Standard Sterile', pack: '50 Units' },

  // Syringes & Needles
  { name: 'Auto-Disable & Disposable Syringes with Needle', dosageForm: M, drugClass: 'Syringes & Needles', strength: '2, 5, 10, 20, 50 mL', pack: '25, 100 pcs Sterile Ribbon Pack' },
  { name: 'Insulin Syringe', dosageForm: M, drugClass: 'Syringes & Needles', strength: '1 mL', pack: '100 Units' },
  { name: 'Spinal Needles (22G / 23G / 25G)', dosageForm: M, drugClass: 'Syringes & Needles', strength: '22G, 23G, 25G', pack: '25, 50 Units' },
  { name: 'Surgical Needles (21G / 23G)', dosageForm: M, drugClass: 'Syringes & Needles', strength: '21G, 23G', pack: '100 Units' },

  // Bandages, Dressings & Cotton
  { name: 'Absorbent Cotton Bandage Roll (25×17 Mesh)', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '90 cm × 100 m', pack: '1 Roll' },
  { name: 'Adhesive Bandage Strips', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '72 × 19 mm', pack: '100 Units' },
  { name: 'Adhesive Elastic Bandage', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '5 cm / 10 cm × 4.5 m', pack: '1 Roll' },
  { name: 'Adhesive Perforated Zinc Oxide Plaster', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '2.5 cm × 5 m, 10 cm × 5 m', pack: '1, 12 Units' },
  { name: 'Cotton Wool Rolls (Absorbent)', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '100 g, 250 g, 500 g', pack: '1 Roll' },
  { name: 'Disposable Dressing Kit', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: 'Standard Sterile', pack: '1 Unit' },
  { name: 'Elastic Bandage', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '5, 7.5, 10 cm × 4.5 m', pack: '12 Units' },
  { name: 'Gauze Bandage Rolls (25×17 Mesh)', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '7.5/10 cm × 5 m | 90 cm × 5/10 m', pack: '1, 12 Units' },
  { name: 'Gauze Compress Non-Sterile', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '10×10 cm, 15×15 cm', pack: '100 Units' },
  { name: 'Gauze Compress Sterile (8-Ply)', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '10×10 cm, 20×20 cm', pack: '10, 50 Units' },
  { name: 'Hospital Bed Paper Roll', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '50 cm × 60 m, 63 cm × 100 m', pack: '1 Roll' },
  { name: 'Orthopedic Padded Cotton Roll', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '10 cm × 3 m', pack: '1 Unit' },
  { name: 'POP (Plaster of Paris) Bandage Rolls', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '10, 15, 20, 30 cm × 3 m', pack: '1x6, 1x7, 1x12 Rolls' },
  { name: 'Sterile Wooden Cotton Swabs', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: 'Standard Sterile', pack: '500 Units' },
  { name: 'Uncoated Flat Gauze Roll', dosageForm: M, drugClass: 'Bandages, Gauze & Dressings', strength: '10, 15, 20 cm × 200 m', pack: '1 Roll' },

  // Surgical Sutures & Blades
  { name: 'Chromic Catgut Sutures (USP 0, 1, 2/0, 3/0)', dosageForm: M, drugClass: 'Surgical Sutures & Blades', strength: 'USP 3/0 to 1', pack: '1x12 Foil Box' },
  { name: 'Nylon Sutures (USP 3/0, 75 cm Reverse Needle)', dosageForm: M, drugClass: 'Surgical Sutures & Blades', strength: 'USP 3/0 · 40 mm', pack: '1x12 Foil Box' },
  { name: 'PGA / Vicryl Absorbable Sutures (1/0, 2/0, 3/0)', dosageForm: M, drugClass: 'Surgical Sutures & Blades', strength: 'USP 3/0 to 1/0', pack: '1x12 Foil Box' },
  { name: 'Silk Sutures (USP 0, 1/0, 2/0, 3/0)', dosageForm: M, drugClass: 'Surgical Sutures & Blades', strength: 'USP 3/0 to 0', pack: '1x12 Foil Box' },
  { name: 'Small Surgery Instrument Kit (14 Pieces)', dosageForm: M, drugClass: 'Surgical Sutures & Blades', strength: 'Stainless Steel', pack: '1 Kit' },
  { name: 'Surgical Blades (No. 18, 20, 21, 22, 23)', dosageForm: M, drugClass: 'Surgical Sutures & Blades', strength: 'Sterile Carbon/SS', pack: '100 Units' },

  // Catheters, Airway, Anesthesia & Bags
  { name: 'Colostomy Bag', dosageForm: M, drugClass: 'Catheters, Airway & Bags', strength: 'Adult Drainable', pack: '20 Units' },
  { name: 'Endotracheal Tube with Cuff', dosageForm: M, drugClass: 'Catheters, Airway & Bags', strength: '6.0 mm, 7.0 mm, 8.0 mm', pack: '1 Unit Sterile' },
  { name: 'Epidural Anesthesia Kit', dosageForm: M, drugClass: 'Catheters, Airway & Bags', strength: 'Standard Sterile', pack: '1 Kit' },
  { name: 'Feeding Tube (18 Fr)', dosageForm: M, drugClass: 'Catheters, Airway & Bags', strength: '18 Fr', pack: '20 Units' },
  { name: 'Foley Balloon Catheter (F8–F22)', dosageForm: M, drugClass: 'Catheters, Airway & Bags', strength: '8, 10, 12, 14, 16, 18, 20, 22 Fr', pack: '10 Units' },
  { name: 'Guedel Oropharyngeal Airway (No. 2, 3, 4)', dosageForm: M, drugClass: 'Catheters, Airway & Bags', strength: 'Green / Yellow / Red', pack: '1 Unit' },
  { name: 'Oxygen Mask (Adult XL / Children M)', dosageForm: M, drugClass: 'Catheters, Airway & Bags', strength: 'Adult / Paediatric', pack: '1 Unit' },
  { name: 'Urine Bag (Adult 2000 mL / Paediatric)', dosageForm: M, drugClass: 'Catheters, Airway & Bags', strength: '2000 mL / Paediatric', pack: '10 / 25 Units' },
  { name: 'Urine Specimen Container', dosageForm: M, drugClass: 'Catheters, Airway & Bags', strength: '50 mL', pack: '100 pcs' },

  // Gloves, PPE, Hygiene & Hospital Care
  { name: 'Adult Diapers (M / L)', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'Medium / Large', pack: '10 Units' },
  { name: 'Bamboo Wooden Spatula / Tongue Depressor', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'Standard Export', pack: '100 Units' },
  { name: 'Children Diapers (3–6 kg / 7–12 kg)', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'All Sizes', pack: '36 / 48 Units' },
  { name: 'Disposable Apron / Protective Wear', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'Standard Disposable', pack: '50 Units' },
  { name: 'Disposable Vinyl & Examination Gloves (Powder-Free)', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'S / M / L / XL', pack: '1x100 Box' },
  { name: 'Face Mask (3-Ply) & Face Shield', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: '3-Ply / Full Shield', pack: '50 Masks / 1 Shield' },
  { name: 'Hand Sanitizer Gel (50 mL, 100 mL, 200 mL, 5 L)', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: '50 mL–5 L', pack: '1, 6 Units' },
  { name: 'Medicine Dispensing Bags (Small / Medium / Big)', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'With / Without Handle', pack: '1x100 Pack' },
  { name: 'Rubber Mackintosh Sheet for Hospital Bed', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'Standard Hospital', pack: '1 Unit' },
  { name: 'Service Tray & Stainless Steel Urinal Pot', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'Stainless Steel', pack: '1 Unit' },
  { name: 'Surgical Cap, Gown & Scrubs Set', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'Disposable / With Napkins', pack: '1–100 Units' },
  { name: 'Surgical Sterile Gloves (7.5 / 8.0)', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'Size 7.5, 8.0', pack: '50 Pairs' },
  { name: 'Vaginal Speculum (Disposable)', dosageForm: M, drugClass: 'Gloves, PPE & Hospital Care', strength: 'Sterile S / M / L', pack: '1 Unit' },

  // Diagnostic, Lab & Orthopedic Supplies
  { name: 'Anti-D IgG / IgM Monoclonal Grouping Reagent', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: '10 mL', pack: '1 Vial' },
  { name: 'Blood Glucose Meter & Test Strips', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Meter + 25 Strips', pack: '1 Kit / 25 Strips' },
  { name: 'Blood Lancet (Disposable)', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Sterile', pack: '100 Units' },
  { name: 'Digital Arm Blood Pressure Monitor', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Automated Cuff', pack: '1 Unit' },
  { name: 'Digital & Mercury Thermometers', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Clinical Grade', pack: '1 Unit' },
  { name: 'Disposable ECG Electrodes', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Pre-Gelled', pack: '50 pcs' },
  { name: 'Giemsa Stain, Immersion Oil & Lyse Reagent', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: '100 mL, 500 mL', pack: '1 Bottle' },
  { name: 'Glass Test Tubes (5 mL, 10 mL, 15 mL)', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: '12×75, 15×125, 15×150 mm', pack: '100 pcs' },
  { name: 'Manual Sphygmomanometer (With / Without Stethoscope)', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Aneroid', pack: '1 Unit' },
  { name: 'Medical Crutches & Rollator Walker', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Underarm / Adult Grey', pack: '1 Pair / 1 Unit' },
  { name: 'Methanol & Sodium Citrate 3.8% Lab Solution', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: '1 L / Lab Grade', pack: '1 Bottle' },
  { name: 'Pregnancy Rapid Test Strip / Cassette', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'HCG Rapid', pack: '1x50 Box' },
  { name: 'Stethoscope (Single / Dual Head)', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Acoustic SS', pack: '1 Unit' },
  { name: 'Tally Counter', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Lab Manual', pack: '1 Unit' },
  { name: 'Titanium Orthopedic Locking Plates, Screws & IM Nails', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Ti-6Al-4V Medical Grade', pack: 'Sterile Surgical Tray + Box' },
  { name: 'Ultrasound Gel', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: '250 mL, 1 L', pack: '1 Bottle' },
  { name: 'Weighing Scale (Adult / Infant / Tray)', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: 'Digital Clinical', pack: '1 Unit' },
  { name: 'Westergren ESR Stand with 10 Tubes', dosageForm: M, drugClass: 'Orthopedic & Diagnostic Supplies', strength: '10 mL', pack: '1 Complete Set' },
];
