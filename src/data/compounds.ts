import { Element } from './elements';

export interface Compound {
  formula: string;
  name: string;
  nameFa: string;
  bondType: 'ionic' | 'covalent' | 'metallic';
  molecularShape: string;
  physicalState: 'solid' | 'liquid' | 'gas';
  meltingPoint: number | null;
  boilingPoint: number | null;
  properties: string[];
  propertiesFa: string[];
  structure: string;
  density?: number | null;
  solubility?: string;
  color?: string;
  odor?: string;
  reactivity?: string[];
  reactivityFa?: string[];
}

export interface SavedMolecule {
  id: string;
  elements: Element[];
  formula: string;
  name: string;
  nameFa: string;
  bondType: 'ionic' | 'covalent' | 'metallic';
  createdAt: Date;
}

export const knownCompounds: Record<string, Compound> = {
  'NaCl': {
    formula: 'NaCl',
    name: 'Sodium Chloride',
    nameFa: 'کلرید سدیم (نمک طعام)',
    bondType: 'ionic',
    molecularShape: 'Cubic Crystal Lattice',
    physicalState: 'solid',
    meltingPoint: 801,
    boilingPoint: 1413,
    properties: ['Electrolyte when dissolved', 'High melting point', 'Brittle solid', 'Conducts electricity in molten state'],
    propertiesFa: ['الکترولیت در حالت محلول', 'نقطه ذوب بالا', 'جامد شکننده', 'در حالت مذاب رسانای الکتریسیته'],
    structure: 'ionic-lattice',
    density: 2.165,
    solubility: 'محلول در آب (359 g/L)',
    color: 'سفید بلوری',
    reactivity: ['Reacts with silver nitrate', 'Stable at room temperature'],
    reactivityFa: ['با نیترات نقره واکنش می‌دهد', 'در دمای اتاق پایدار']
  },
  'H2O': {
    formula: 'H₂O',
    name: 'Water',
    nameFa: 'آب',
    bondType: 'covalent',
    molecularShape: 'Bent (Angular)',
    physicalState: 'liquid',
    meltingPoint: 0,
    boilingPoint: 100,
    properties: ['Universal solvent', 'High specific heat', 'Polar molecule', 'Hydrogen bonding'],
    propertiesFa: ['حلال جهانی', 'ظرفیت گرمایی بالا', 'مولکول قطبی', 'پیوند هیدروژنی'],
    structure: 'bent',
    density: 1.0,
    solubility: 'حلال پایه',
    color: 'بی‌رنگ',
    odor: 'بی‌بو',
    reactivity: ['Reacts with alkali metals', 'Ionizes weakly'],
    reactivityFa: ['با فلزات قلیایی واکنش می‌دهد', 'یونیزاسیون ضعیف']
  },
  'CO2': {
    formula: 'CO₂',
    name: 'Carbon Dioxide',
    nameFa: 'دی‌اکسید کربن',
    bondType: 'covalent',
    molecularShape: 'Linear',
    physicalState: 'gas',
    meltingPoint: -78.5,
    boilingPoint: -56.6,
    properties: ['Non-polar molecule', 'Greenhouse gas', 'Sublimes at standard pressure', 'Used in photosynthesis'],
    propertiesFa: ['مولکول غیرقطبی', 'گاز گلخانه‌ای', 'در فشار استاندارد تصعید می‌شود', 'در فتوسنتز استفاده می‌شود'],
    structure: 'linear',
    density: 0.001977,
    solubility: 'کم‌محلول در آب',
    color: 'بی‌رنگ',
    odor: 'بی‌بو (در غلظت‌های کم)'
  },
  'HCl': {
    formula: 'HCl',
    name: 'Hydrochloric Acid',
    nameFa: 'اسید هیدروکلریک',
    bondType: 'covalent',
    molecularShape: 'Linear',
    physicalState: 'gas',
    meltingPoint: -114.2,
    boilingPoint: -85.1,
    properties: ['Strong acid', 'Polar covalent bond', 'Corrosive', 'Forms hydronium ions in water'],
    propertiesFa: ['اسید قوی', 'پیوند کوالانسی قطبی', 'خورنده', 'در آب یون هیدرونیم تشکیل می‌دهد'],
    structure: 'linear',
    density: 0.00149,
    color: 'بی‌رنگ',
    odor: 'تند و خفه‌کننده'
  },
  'NH3': {
    formula: 'NH₃',
    name: 'Ammonia',
    nameFa: 'آمونیاک',
    bondType: 'covalent',
    molecularShape: 'Trigonal Pyramidal',
    physicalState: 'gas',
    meltingPoint: -77.7,
    boilingPoint: -33.3,
    properties: ['Pungent odor', 'Weak base', 'Polar molecule', 'Used in fertilizers'],
    propertiesFa: ['بوی تند', 'باز ضعیف', 'مولکول قطبی', 'در کودها استفاده می‌شود'],
    structure: 'trigonal-pyramidal',
    density: 0.000769,
    color: 'بی‌رنگ',
    odor: 'تند و نفس‌گیر'
  },
  'CH4': {
    formula: 'CH₄',
    name: 'Methane',
    nameFa: 'متان',
    bondType: 'covalent',
    molecularShape: 'Tetrahedral',
    physicalState: 'gas',
    meltingPoint: -182.5,
    boilingPoint: -161.5,
    properties: ['Combustible', 'Greenhouse gas', 'Non-polar', 'Main component of natural gas'],
    propertiesFa: ['قابل اشتعال', 'گاز گلخانه‌ای', 'غیرقطبی', 'ترکیب اصلی گاز طبیعی'],
    structure: 'tetrahedral',
    density: 0.000656,
    color: 'بی‌رنگ',
    odor: 'بی‌بو (بو‌دهنده اضافه می‌شود)'
  },
  'MgO': {
    formula: 'MgO',
    name: 'Magnesium Oxide',
    nameFa: 'اکسید منیزیم',
    bondType: 'ionic',
    molecularShape: 'Cubic Crystal Lattice',
    physicalState: 'solid',
    meltingPoint: 2852,
    boilingPoint: 3600,
    properties: ['Refractory material', 'High melting point', 'Electrical insulator', 'Used in antacids'],
    propertiesFa: ['ماده نسوز', 'نقطه ذوب بسیار بالا', 'عایق الکتریکی', 'در آنتی‌اسیدها استفاده می‌شود'],
    structure: 'ionic-lattice',
    density: 3.58,
    color: 'سفید',
    solubility: 'کم‌محلول در آب'
  },
  'CaCl2': {
    formula: 'CaCl₂',
    name: 'Calcium Chloride',
    nameFa: 'کلرید کلسیم',
    bondType: 'ionic',
    molecularShape: 'Orthorhombic Crystal',
    physicalState: 'solid',
    meltingPoint: 772,
    boilingPoint: 1935,
    properties: ['Hygroscopic', 'De-icing agent', 'Food additive', 'Exothermic when dissolved'],
    propertiesFa: ['رطوبت‌گیر', 'ماده ضد یخ', 'افزودنی غذایی', 'هنگام حل شدن گرمازا'],
    structure: 'ionic-lattice',
    density: 2.15,
    color: 'سفید',
    solubility: 'بسیار محلول در آب'
  },
  'H2S': {
    formula: 'H₂S',
    name: 'Hydrogen Sulfide',
    nameFa: 'سولفید هیدروژن',
    bondType: 'covalent',
    molecularShape: 'Bent (Angular)',
    physicalState: 'gas',
    meltingPoint: -82,
    boilingPoint: -60,
    properties: ['Rotten egg smell', 'Toxic', 'Weak acid', 'Flammable'],
    propertiesFa: ['بوی تخم مرغ گندیده', 'سمی', 'اسید ضعیف', 'قابل اشتعال'],
    structure: 'bent',
    density: 0.00136,
    color: 'بی‌رنگ',
    odor: 'بوی تخم مرغ گندیده'
  },
  'O2': {
    formula: 'O₂',
    name: 'Oxygen',
    nameFa: 'اکسیژن',
    bondType: 'covalent',
    molecularShape: 'Linear',
    physicalState: 'gas',
    meltingPoint: -218.8,
    boilingPoint: -183,
    properties: ['Supports combustion', 'Essential for respiration', 'Paramagnetic', 'Colorless and odorless'],
    propertiesFa: ['احتراق را پشتیبانی می‌کند', 'برای تنفس ضروری', 'پارامغناطیس', 'بی‌رنگ و بی‌بو'],
    structure: 'linear',
    density: 0.001429,
    color: 'بی‌رنگ'
  },
  'N2': {
    formula: 'N₂',
    name: 'Nitrogen',
    nameFa: 'نیتروژن',
    bondType: 'covalent',
    molecularShape: 'Linear',
    physicalState: 'gas',
    meltingPoint: -210,
    boilingPoint: -196,
    properties: ['Triple bond', 'Inert at room temperature', 'Makes up 78% of atmosphere', 'Used in cryogenics'],
    propertiesFa: ['پیوند سه‌گانه', 'در دمای اتاق بی‌اثر', '۷۸٪ اتمسفر را تشکیل می‌دهد', 'در سرمازایی استفاده می‌شود'],
    structure: 'linear',
    density: 0.00125,
    color: 'بی‌رنگ'
  },
  'KBr': {
    formula: 'KBr',
    name: 'Potassium Bromide',
    nameFa: 'برومید پتاسیم',
    bondType: 'ionic',
    molecularShape: 'Cubic Crystal Lattice',
    physicalState: 'solid',
    meltingPoint: 734,
    boilingPoint: 1435,
    properties: ['White crystalline powder', 'Used in photography', 'Sedative properties', 'Highly soluble in water'],
    propertiesFa: ['پودر بلوری سفید', 'در عکاسی استفاده می‌شود', 'خواص آرام‌بخش', 'بسیار محلول در آب'],
    structure: 'ionic-lattice',
    density: 2.74,
    color: 'سفید بلوری'
  },
  'LiF': {
    formula: 'LiF',
    name: 'Lithium Fluoride',
    nameFa: 'فلوئورید لیتیم',
    bondType: 'ionic',
    molecularShape: 'Cubic Crystal Lattice',
    physicalState: 'solid',
    meltingPoint: 845,
    boilingPoint: 1676,
    properties: ['Low refractive index', 'Transparent to UV light', 'Used in optics', 'Low solubility'],
    propertiesFa: ['ضریب شکست پایین', 'شفاف برای نور فرابنفش', 'در اپتیک استفاده می‌شود', 'حلالیت کم'],
    structure: 'ionic-lattice',
    density: 2.635,
    color: 'سفید'
  },
  'SO2': {
    formula: 'SO₂',
    name: 'Sulfur Dioxide',
    nameFa: 'دی‌اکسید گوگرد',
    bondType: 'covalent',
    molecularShape: 'Bent (Angular)',
    physicalState: 'gas',
    meltingPoint: -72,
    boilingPoint: -10,
    properties: ['Pungent smell', 'Causes acid rain', 'Preservative', 'Bleaching agent'],
    propertiesFa: ['بوی تند', 'باعث باران اسیدی', 'نگهدارنده', 'ماده سفیدکننده'],
    structure: 'bent',
    density: 0.00266,
    color: 'بی‌رنگ',
    odor: 'تند و خفه‌کننده'
  },
  'NO2': {
    formula: 'NO₂',
    name: 'Nitrogen Dioxide',
    nameFa: 'دی‌اکسید نیتروژن',
    bondType: 'covalent',
    molecularShape: 'Bent (Angular)',
    physicalState: 'gas',
    meltingPoint: -11.2,
    boilingPoint: 21.2,
    properties: ['Brown color', 'Toxic', 'Air pollutant', 'Forms nitric acid'],
    propertiesFa: ['رنگ قهوه‌ای', 'سمی', 'آلاینده هوا', 'اسید نیتریک تشکیل می‌دهد'],
    structure: 'bent',
    density: 0.00188,
    color: 'قهوه‌ای مایل به قرمز'
  },
  'H2': {
    formula: 'H₂',
    name: 'Hydrogen',
    nameFa: 'هیدروژن',
    bondType: 'covalent',
    molecularShape: 'Linear',
    physicalState: 'gas',
    meltingPoint: -259.2,
    boilingPoint: -252.9,
    properties: ['Lightest element', 'Highly flammable', 'Clean fuel', 'Used in hydrogenation'],
    propertiesFa: ['سبک‌ترین عنصر', 'بسیار قابل اشتعال', 'سوخت پاک', 'در هیدروژناسیون استفاده می‌شود'],
    structure: 'linear',
    density: 0.00008988,
    color: 'بی‌رنگ'
  },
  'Cl2': {
    formula: 'Cl₂',
    name: 'Chlorine',
    nameFa: 'کلر',
    bondType: 'covalent',
    molecularShape: 'Linear',
    physicalState: 'gas',
    meltingPoint: -101.5,
    boilingPoint: -34,
    properties: ['Yellow-green gas', 'Strong oxidizer', 'Disinfectant', 'Toxic'],
    propertiesFa: ['گاز زرد-سبز', 'اکسیدکننده قوی', 'ضدعفونی‌کننده', 'سمی'],
    structure: 'linear',
    density: 0.003214,
    color: 'زرد مایل به سبز'
  },
  'F2': {
    formula: 'F₂',
    name: 'Fluorine',
    nameFa: 'فلوئور',
    bondType: 'covalent',
    molecularShape: 'Linear',
    physicalState: 'gas',
    meltingPoint: -219.6,
    boilingPoint: -188.1,
    properties: ['Most reactive element', 'Pale yellow gas', 'Strongest oxidizer', 'Very toxic'],
    propertiesFa: ['واکنش‌پذیرترین عنصر', 'گاز زرد کم‌رنگ', 'قوی‌ترین اکسیدکننده', 'بسیار سمی'],
    structure: 'linear',
    density: 0.001696,
    color: 'زرد کم‌رنگ'
  },
  'NaF': {
    formula: 'NaF',
    name: 'Sodium Fluoride',
    nameFa: 'فلوئورید سدیم',
    bondType: 'ionic',
    molecularShape: 'Cubic Crystal Lattice',
    physicalState: 'solid',
    meltingPoint: 993,
    boilingPoint: 1704,
    properties: ['Used in toothpaste', 'White crystalline solid', 'Prevents dental cavities', 'Toxic in large doses'],
    propertiesFa: ['در خمیردندان استفاده می‌شود', 'جامد بلوری سفید', 'از پوسیدگی دندان جلوگیری می‌کند', 'در دوزهای بالا سمی'],
    structure: 'ionic-lattice',
    density: 2.558,
    color: 'سفید بلوری'
  },
  'KCl': {
    formula: 'KCl',
    name: 'Potassium Chloride',
    nameFa: 'کلرید پتاسیم',
    bondType: 'ionic',
    molecularShape: 'Cubic Crystal Lattice',
    physicalState: 'solid',
    meltingPoint: 770,
    boilingPoint: 1420,
    properties: ['Salt substitute', 'Used in fertilizers', 'Essential mineral', 'Electrolyte'],
    propertiesFa: ['جایگزین نمک', 'در کودها استفاده می‌شود', 'ماده معدنی ضروری', 'الکترولیت'],
    structure: 'ionic-lattice',
    density: 1.984,
    color: 'سفید بلوری'
  },
  'CaO': {
    formula: 'CaO',
    name: 'Calcium Oxide',
    nameFa: 'اکسید کلسیم (آهک زنده)',
    bondType: 'ionic',
    molecularShape: 'Cubic Crystal Lattice',
    physicalState: 'solid',
    meltingPoint: 2572,
    boilingPoint: 2850,
    properties: ['Quickite', 'Highly reactive with water', 'Used in cement', 'Strong base'],
    propertiesFa: ['آهک زنده', 'واکنش شدید با آب', 'در سیمان استفاده می‌شود', 'باز قوی'],
    structure: 'ionic-lattice',
    density: 3.34,
    color: 'سفید'
  },
  'NaOH': {
    formula: 'NaOH',
    name: 'Sodium Hydroxide',
    nameFa: 'سود سوزآور',
    bondType: 'ionic',
    molecularShape: 'Linear',
    physicalState: 'solid',
    meltingPoint: 323,
    boilingPoint: 1388,
    properties: ['Strong base', 'Hygroscopic', 'Used in soap making', 'Corrosive'],
    propertiesFa: ['باز قوی', 'رطوبت‌گیر', 'در صابون‌سازی استفاده می‌شود', 'خورنده'],
    structure: 'ionic-lattice',
    density: 2.13,
    color: 'سفید'
  },
  'Fe2O3': {
    formula: 'Fe₂O₃',
    name: 'Iron(III) Oxide',
    nameFa: 'اکسید آهن (III) - زنگ آهن',
    bondType: 'ionic',
    molecularShape: 'Corundum Structure',
    physicalState: 'solid',
    meltingPoint: 1565,
    boilingPoint: null,
    properties: ['Rust', 'Red-brown color', 'Used as pigment', 'Catalyst'],
    propertiesFa: ['زنگ', 'رنگ قرمز-قهوه‌ای', 'به عنوان رنگدانه استفاده می‌شود', 'کاتالیزور'],
    structure: 'ionic-lattice',
    density: 5.24,
    color: 'قرمز-قهوه‌ای'
  },
  'Al2O3': {
    formula: 'Al₂O₃',
    name: 'Aluminum Oxide',
    nameFa: 'اکسید آلومینیم (آلومینا)',
    bondType: 'ionic',
    molecularShape: 'Corundum Structure',
    physicalState: 'solid',
    meltingPoint: 2072,
    boilingPoint: 2977,
    properties: ['Very hard', 'Electrical insulator', 'Abrasive', 'Ceramic material'],
    propertiesFa: ['بسیار سخت', 'عایق الکتریکی', 'ساینده', 'ماده سرامیکی'],
    structure: 'ionic-lattice',
    density: 3.95,
    color: 'سفید'
  }
};

// Extended element prefixes for naming
const elementPrefixes: Record<string, string> = {
  'H': 'هیدرو',
  'O': 'اکسی',
  'N': 'نیترو',
  'C': 'کربو',
  'S': 'سولفو',
  'P': 'فسفو',
  'F': 'فلوئورو',
  'Cl': 'کلرو',
  'Br': 'برومو',
  'I': 'یودو',
  'Na': 'سدیم',
  'K': 'پتاسیم',
  'Ca': 'کلسیم',
  'Mg': 'منیزیم',
  'Fe': 'آهن',
  'Cu': 'مس',
  'Zn': 'روی',
  'Al': 'آلومینیم',
  'Li': 'لیتیم',
  'Be': 'بریلیم',
  'B': 'بور',
  'Si': 'سیلیسیم',
  'Ag': 'نقره',
  'Au': 'طلا',
  'Hg': 'جیوه',
  'Pb': 'سرب',
  'Sn': 'قلع',
  'Ti': 'تیتانیم',
  'Cr': 'کروم',
  'Mn': 'منگنز',
  'Co': 'کبالت',
  'Ni': 'نیکل',
  'Ba': 'باریم',
  'Sr': 'استرانسیم'
};

const numericPrefixesFa: Record<number, string> = {
  1: 'مونو',
  2: 'دی',
  3: 'تری',
  4: 'تترا',
  5: 'پنتا',
  6: 'هگزا',
  7: 'هپتا',
  8: 'اکتا'
};

const suffixesByCategory: Record<string, { fa: string; en: string }> = {
  'halogen': { fa: 'ید', en: 'ide' },
  'nonmetal': { fa: 'ید', en: 'ide' },
  'metalloid': { fa: 'ید', en: 'ide' }
};

export const determineBondType = (element1: Element, element2: Element): 'ionic' | 'covalent' | 'metallic' => {
  if (!element1.electronegativity || !element2.electronegativity) {
    const metalCategories = ['alkali-metal', 'alkaline-earth', 'transition-metal', 'post-transition', 'lanthanide', 'actinide'];
    const nonmetalCategories = ['nonmetal', 'halogen'];
    
    const e1IsMetal = metalCategories.includes(element1.category);
    const e2IsMetal = metalCategories.includes(element2.category);
    const e1IsNonmetal = nonmetalCategories.includes(element1.category);
    const e2IsNonmetal = nonmetalCategories.includes(element2.category);
    
    if ((e1IsMetal && e2IsNonmetal) || (e1IsNonmetal && e2IsMetal)) {
      return 'ionic';
    }
    if (e1IsMetal && e2IsMetal) {
      return 'metallic';
    }
    return 'covalent';
  }
  
  const electronegativityDifference = Math.abs(element1.electronegativity - element2.electronegativity);
  
  if (electronegativityDifference > 1.7) {
    return 'ionic';
  } else {
    return 'covalent';
  }
};

export const generateFormula = (elements: Element[]): string => {
  const elementCounts: Record<string, number> = {};
  
  elements.forEach(el => {
    elementCounts[el.symbol] = (elementCounts[el.symbol] || 0) + 1;
  });
  
  const sortedSymbols = Object.keys(elementCounts).sort((a, b) => {
    const elA = elements.find(e => e.symbol === a)!;
    const elB = elements.find(e => e.symbol === b)!;
    
    const metalCategories = ['alkali-metal', 'alkaline-earth', 'transition-metal'];
    const aIsMetal = metalCategories.includes(elA.category);
    const bIsMetal = metalCategories.includes(elB.category);
    
    if (aIsMetal && !bIsMetal) return -1;
    if (!aIsMetal && bIsMetal) return 1;
    return 0;
  });
  
  let formula = '';
  sortedSymbols.forEach(symbol => {
    const count = elementCounts[symbol];
    if (count === 1) {
      formula += symbol;
    } else {
      const subscript = count.toString().split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[parseInt(d)]).join('');
      formula += symbol + subscript;
    }
  });
  
  return formula;
};

export const getCompound = (formula: string): Compound | null => {
  const normalizedFormula = formula.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (m) => '0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(m)]);
  return knownCompounds[normalizedFormula] || null;
};

// Generate smart name for unknown compounds
export const generateCompoundName = (elements: Element[], bondType: 'ionic' | 'covalent' | 'metallic'): { name: string; nameFa: string } => {
  const elementCounts: Record<string, { element: Element; count: number }> = {};
  
  elements.forEach(el => {
    if (!elementCounts[el.symbol]) {
      elementCounts[el.symbol] = { element: el, count: 0 };
    }
    elementCounts[el.symbol].count++;
  });
  
  const uniqueElements = Object.values(elementCounts);
  
  // Separate metals and non-metals
  const metalCategories = ['alkali-metal', 'alkaline-earth', 'transition-metal', 'post-transition', 'lanthanide', 'actinide'];
  const metals = uniqueElements.filter(e => metalCategories.includes(e.element.category));
  const nonMetals = uniqueElements.filter(e => !metalCategories.includes(e.element.category));
  
  let nameFa = '';
  let nameEn = '';
  
  if (bondType === 'ionic' && metals.length > 0 && nonMetals.length > 0) {
    // Ionic compound naming: Metal + Non-metal with -ide suffix
    const metal = metals[0];
    const nonMetal = nonMetals[0];
    
    const nonMetalSuffix = suffixesByCategory[nonMetal.element.category] || { fa: 'ید', en: 'ide' };
    const nonMetalBase = nonMetal.element.nameFa.slice(0, -1); // Remove last character for Persian
    
    nameFa = `${nonMetalBase}${nonMetalSuffix.fa} ${metal.element.nameFa}`;
    nameEn = `${metal.element.name} ${nonMetal.element.name.slice(0, -3) || nonMetal.element.name}${nonMetalSuffix.en}`;
    
    // Add count prefix if more than 1
    if (nonMetal.count > 1) {
      nameFa = `${numericPrefixesFa[nonMetal.count] || ''}${nameFa}`;
    }
  } else if (bondType === 'covalent') {
    // Covalent compound naming with prefixes
    const sortedElements = [...uniqueElements].sort((a, b) => {
      // More electronegative element comes second
      const enA = a.element.electronegativity || 0;
      const enB = b.element.electronegativity || 0;
      return enA - enB;
    });
    
    if (sortedElements.length === 2) {
      const first = sortedElements[0];
      const second = sortedElements[1];
      
      const firstPrefix = first.count > 1 ? (numericPrefixesFa[first.count] || '') : '';
      const secondPrefix = second.count > 1 ? (numericPrefixesFa[second.count] || '') : '';
      
      const firstPart = elementPrefixes[first.element.symbol] || first.element.nameFa;
      const secondBase = elementPrefixes[second.element.symbol] || second.element.nameFa.slice(0, -1);
      
      nameFa = `${secondPrefix}${secondBase}ید ${firstPrefix}${firstPart}`;
      nameEn = `${first.element.name} ${second.element.name}ide`;
    } else {
      // For complex molecules, combine element names
      nameFa = uniqueElements.map(e => {
        const prefix = e.count > 1 ? (numericPrefixesFa[e.count] || '') : '';
        return `${prefix}${elementPrefixes[e.element.symbol] || e.element.nameFa}`;
      }).join(' ');
      nameEn = uniqueElements.map(e => e.element.name).join(' ');
    }
  } else if (bondType === 'metallic') {
    // Metallic compounds - alloys
    nameFa = `آلیاژ ${uniqueElements.map(e => e.element.nameFa).join('-')}`;
    nameEn = `${uniqueElements.map(e => e.element.name).join('-')} Alloy`;
  } else {
    // Default naming based on composition
    nameFa = `ترکیب ${uniqueElements.map(e => {
      const prefix = e.count > 1 ? `(${e.count})` : '';
      return `${e.element.nameFa}${prefix}`;
    }).join(' و ')}`;
    nameEn = uniqueElements.map(e => `${e.element.name}${e.count > 1 ? e.count : ''}`).join('');
  }
  
  return { name: nameEn, nameFa };
};

// Predict compound properties
export const predictCompoundProperties = (elements: Element[], bondType: 'ionic' | 'covalent' | 'metallic'): string[] => {
  const properties: string[] = [];
  
  // Calculate average electronegativity
  const avgEN = elements.reduce((sum, el) => sum + (el.electronegativity || 0), 0) / elements.length;
  
  if (bondType === 'ionic') {
    properties.push('رسانای الکتریسیته در حالت مذاب');
    properties.push('نقطه ذوب بالا');
    properties.push('محلول در آب');
    properties.push('ساختار بلوری');
    properties.push('شکننده در حالت جامد');
  } else if (bondType === 'covalent') {
    if (avgEN > 2.5) {
      properties.push('مولکول قطبی');
      properties.push('قابل حل در آب');
    } else {
      properties.push('مولکول غیرقطبی');
      properties.push('غیر قابل حل در آب');
    }
    properties.push('نقطه ذوب و جوش پایین');
    properties.push('نارسانای الکتریسیته');
  } else if (bondType === 'metallic') {
    properties.push('رسانای الکتریسیته');
    properties.push('رسانای گرما');
    properties.push('شکل‌پذیر');
    properties.push('براق');
  }
  
  // Check for specific element properties
  const hasHalogen = elements.some(el => el.category === 'halogen');
  const hasAlkali = elements.some(el => el.category === 'alkali-metal');
  const hasOxygen = elements.some(el => el.symbol === 'O');
  const hasHydrogen = elements.some(el => el.symbol === 'H');
  const hasNitrogen = elements.some(el => el.symbol === 'N');
  const hasSulfur = elements.some(el => el.symbol === 'S');
  
  if (hasHalogen && hasAlkali) {
    properties.push('نمک‌گونه');
  }
  
  if (hasOxygen && hasHydrogen) {
    properties.push('احتمال تشکیل پیوند هیدروژنی');
  }
  
  if (hasNitrogen && hasHydrogen) {
    properties.push('خاصیت بازی');
  }
  
  if (hasSulfur) {
    properties.push('احتمال بوی نامطبوع');
  }
  
  return properties;
};

// Estimate physical properties
export const estimatePhysicalProperties = (elements: Element[], bondType: 'ionic' | 'covalent' | 'metallic'): {
  estimatedMeltingPoint: string;
  estimatedBoilingPoint: string;
  estimatedDensity: string;
  estimatedSolubility: string;
} => {
  const avgMass = elements.reduce((sum, el) => sum + el.atomicMass, 0) / elements.length;
  const totalMass = elements.reduce((sum, el) => sum + el.atomicMass, 0);
  
  let meltingRange = '';
  let boilingRange = '';
  let density = '';
  let solubility = '';
  
  if (bondType === 'ionic') {
    meltingRange = '۵۰۰ - ۱۵۰۰ درجه سانتیگراد';
    boilingRange = '۱۰۰۰ - ۲۵۰۰ درجه سانتیگراد';
    density = 'بالا (۱.۵ - ۵ g/cm³)';
    solubility = 'محلول در آب';
  } else if (bondType === 'covalent') {
    if (totalMass < 50) {
      meltingRange = '-۲۵۰ تا -۵۰ درجه سانتیگراد';
      boilingRange = '-۲۰۰ تا ۰ درجه سانتیگراد';
      density = 'پایین (گاز)';
    } else if (totalMass < 150) {
      meltingRange = '-۵۰ تا ۱۰۰ درجه سانتیگراد';
      boilingRange = '۰ تا ۲۰۰ درجه سانتیگراد';
      density = 'متوسط (۰.۵ - ۲ g/cm³)';
    } else {
      meltingRange = '۵۰ تا ۳۰۰ درجه سانتیگراد';
      boilingRange = '۱۰۰ تا ۵۰۰ درجه سانتیگراد';
      density = 'متوسط تا بالا (۱ - ۳ g/cm³)';
    }
    
    const avgEN = elements.reduce((sum, el) => sum + (el.electronegativity || 0), 0) / elements.length;
    solubility = avgEN > 2.5 ? 'قابل حل در آب' : 'غیر قابل حل در آب';
  } else {
    meltingRange = '۵۰۰ - ۳۰۰۰ درجه سانتیگراد';
    boilingRange = '۱۰۰۰ - ۵۰۰۰ درجه سانتیگراد';
    density = 'بالا (۲ - ۲۰ g/cm³)';
    solubility = 'غیر قابل حل';
  }
  
  return {
    estimatedMeltingPoint: meltingRange,
    estimatedBoilingPoint: boilingRange,
    estimatedDensity: density,
    estimatedSolubility: solubility
  };
};

export const predictPhysicalState = (bondType: 'ionic' | 'covalent' | 'metallic', elements: Element[]): 'solid' | 'liquid' | 'gas' => {
  if (bondType === 'ionic') {
    return 'solid';
  }
  
  if (bondType === 'metallic') {
    return 'solid';
  }
  
  const allGases = elements.every(el => el.state === 'gas');
  if (allGases && elements.length <= 3) {
    return 'gas';
  }
  
  const totalMass = elements.reduce((sum, el) => sum + el.atomicMass, 0);
  if (totalMass > 100) {
    return 'solid';
  }
  
  if (totalMass < 40) {
    return 'gas';
  }
  
  return 'liquid';
};

export const getMolecularShape = (elements: Element[]): string => {
  if (elements.length === 1) {
    return 'اتمی';
  }
  
  if (elements.length === 2) {
    return 'خطی (Linear)';
  }
  
  const centralAtom = elements.find(el => el.valenceElectrons > 2);
  if (!centralAtom) return 'خطی (Linear)';
  
  const bondedAtoms = elements.filter(el => el.symbol !== centralAtom.symbol).length;
  const lonePairs = Math.floor((8 - centralAtom.valenceElectrons - bondedAtoms) / 2);
  
  // VSEPR theory
  if (bondedAtoms === 2) {
    if (lonePairs === 0) return 'خطی (Linear)';
    if (lonePairs === 1) return 'خمیده (Bent)';
    if (lonePairs === 2) return 'خمیده (Bent)';
  }
  
  if (bondedAtoms === 3) {
    if (lonePairs === 0) return 'مثلث مسطح (Trigonal Planar)';
    if (lonePairs === 1) return 'هرمی سه‌گوش (Trigonal Pyramidal)';
  }
  
  if (bondedAtoms === 4) {
    if (lonePairs === 0) return 'چهاروجهی (Tetrahedral)';
    if (lonePairs === 1) return 'برّاک بال (Seesaw)';
    if (lonePairs === 2) return 'مربع مسطح (Square Planar)';
  }
  
  if (bondedAtoms === 5) {
    return 'دوهرمی سه‌گوش (Trigonal Bipyramidal)';
  }
  
  if (bondedAtoms === 6) {
    return 'هشت‌وجهی (Octahedral)';
  }
  
  return 'نامشخص';
};

// Calculate molecular weight
export const calculateMolecularWeight = (elements: Element[]): number => {
  return elements.reduce((sum, el) => sum + el.atomicMass, 0);
};

// Get reactivity prediction
export const predictReactivity = (elements: Element[], bondType: 'ionic' | 'covalent' | 'metallic'): string[] => {
  const reactivity: string[] = [];
  
  const hasAlkali = elements.some(el => el.category === 'alkali-metal');
  const hasHalogen = elements.some(el => el.category === 'halogen');
  const hasNobleGas = elements.some(el => el.category === 'noble-gas');
  const hasOxygen = elements.some(el => el.symbol === 'O');
  const hasHydrogen = elements.some(el => el.symbol === 'H');
  
  if (hasNobleGas) {
    reactivity.push('بسیار پایدار و غیر واکنش‌پذیر');
    return reactivity;
  }
  
  if (hasAlkali && !hasHalogen) {
    reactivity.push('واکنش شدید با آب');
    reactivity.push('واکنش با هالوژن‌ها');
  }
  
  if (hasHalogen) {
    reactivity.push('اکسیدکننده');
    if (!hasAlkali) {
      reactivity.push('واکنش با فلزات');
    }
  }
  
  if (hasOxygen) {
    reactivity.push('قابلیت اکسیداسیون');
    if (hasHydrogen) {
      reactivity.push('واکنش با فلزات فعال');
    }
  }
  
  if (bondType === 'ionic') {
    reactivity.push('واکنش تعویض دوگانه');
    reactivity.push('تجزیه الکترولیتی');
  }
  
  if (reactivity.length === 0) {
    reactivity.push('واکنش‌پذیری متوسط');
  }
  
  return reactivity;
};
