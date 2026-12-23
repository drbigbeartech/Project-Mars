export type Category =
  | 'All'
  | 'Sofas'
  | 'Beds'
  | 'Dining'
  | 'Seating'
  | 'Tables'
  | 'Lighting'
  | 'Office';

export interface FinishOption {
  id: string;
  name: string;
  color: string;
  materialGroup: string;
  priceDelta: number;
}

export interface SizeOption {
  id: string;
  label: string;
  dimensions: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<Category, 'All'>;
  designer: string;
  origin: string;
  basePrice: number;
  image: string;
  badge?: string;
  leadTime: string;
  description: string;
  materials: string[];
  finishes: FinishOption[];
  sizes: SizeOption[];
  frameDetails: string;
}

export interface AtelierMaterial {
  id: string;
  name: string;
  origin: string;
  color: string;
  description: string;
  patina: string;
  filterKey: string;
}

export interface StudioScope {
  id: string;
  label: string;
  headline: string;
  summary: string;
  image: string;
  timeline: string;
  investment: string;
  deliverables: { item: string; phase: string }[];
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'sovereign-modular-sofa',
    sku: 'MRS-SF-001',
    name: 'Sovereign Modular Sofa',
    subtitle: 'Architectural low-slung seating system',
    category: 'Sofas',
    designer: 'Lorenzo Bellini',
    origin: 'Meda, Lombardy',
    basePrice: 12400,
    image: './images/hero-living.jpg',
    badge: 'Flagship 2026',
    leadTime: '8–10 Weeks',
    description:
      'Defined by monumental horizontal proportions and recessed architectural feet, Sovereign anchors open-plan living spaces with quiet authority. High-resilience multi-density goose-down cushions float on a solid kiln-dried beechwood chassis.',
    materials: ['Wool Bouclé', 'Roman Travertine', 'Smoked Oak'],
    frameDetails: 'Kiln-dried solid beechwood, brushed bronze plinth',
    finishes: [
      { id: 'ivory-boucle', name: 'Alabaster Wool Bouclé', color: '#E9E2D6', materialGroup: 'Wool Bouclé', priceDelta: 0 },
      { id: 'stone-linen', name: 'Warm Limestone Linen', color: '#CEC5B7', materialGroup: 'Linen', priceDelta: 400 },
      { id: 'espresso-boucle', name: 'Espresso Bouclé', color: '#473B34', materialGroup: 'Wool Bouclé', priceDelta: 650 },
    ],
    sizes: [
      { id: '3-seat', label: 'Linear 3-Seater', dimensions: '280 × 106 × 74 cm', priceDelta: 0 },
      { id: 'l-shape', label: 'L-Shape Chaise', dimensions: '360 × 185 × 74 cm', priceDelta: 2900 },
      { id: 'grand', label: 'Architectural Grand', dimensions: '420 × 210 × 74 cm', priceDelta: 5200 },
    ],
  },
  {
    id: 'brera-cognac-sectional',
    sku: 'MRS-SF-002',
    name: 'Brera Saddle Sectional',
    subtitle: 'Full-grain aniline leather modular lounge',
    category: 'Sofas',
    designer: 'Matteo Ferretti',
    origin: 'Santeramo in Colle, Apulia',
    basePrice: 14800,
    image: './images/sofa-cognac.jpg',
    badge: 'Atelier Leather',
    leadTime: '9–11 Weeks',
    description:
      'Crafted from butter-soft full-grain Italian aniline hides that deepen in warmth over decades. Brera pairs Apulian upholstery mastery with crisp architectural sled legs in hand-burnished antique bronze.',
    materials: ['Aniline Leather', 'Antique Bronze'],
    frameDetails: 'Reinforced steel & beech internal frame, burnished bronze base',
    finishes: [
      { id: 'cognac', name: 'Cognac Aniline', color: '#9A5A32', materialGroup: 'Aniline Leather', priceDelta: 0 },
      { id: 'tobacco', name: 'Tobacco Saddle', color: '#5E3924', materialGroup: 'Aniline Leather', priceDelta: 500 },
      { id: 'clay', name: 'Tuscan Clay Suede', color: '#B08568', materialGroup: 'Aniline Leather', priceDelta: 850 },
    ],
    sizes: [
      { id: 'compact-l', label: 'Compact Chaise', dimensions: '310 × 175 × 76 cm', priceDelta: 0 },
      { id: 'standard-l', label: 'Gallery Modular', dimensions: '375 × 190 × 76 cm', priceDelta: 3400 },
    ],
  },
  {
    id: 'ostuni-crescent-sofa',
    sku: 'MRS-SF-003',
    name: 'Ostuni Curved Island',
    subtitle: 'Organic crescent modular conversation sofa',
    category: 'Sofas',
    designer: 'Chiara Moretti',
    origin: 'Matera, Italy',
    basePrice: 11200,
    image: './images/sofa-curved.jpg',
    badge: 'New Edition',
    leadTime: '8 Weeks',
    description:
      'Sweeping Mediterranean curves soften strict architectural volumes. Ostuni hugs the room like sculpted limestone, inviting unhurried conversation across its tactile, enveloping bouclé silhouette.',
    materials: ['Wool Bouclé', 'Roman Travertine'],
    frameDetails: 'Curved laminated poplar shell with concealed ash gliders',
    finishes: [
      { id: 'cream-boucle', name: 'Chalk Cream Bouclé', color: '#F0EBE1', materialGroup: 'Wool Bouclé', priceDelta: 0 },
      { id: 'sand-boucle', name: 'Puglia Sand Bouclé', color: '#D4C7B4', materialGroup: 'Wool Bouclé', priceDelta: 350 },
    ],
    sizes: [
      { id: 'arc-320', label: 'Crescent 320', dimensions: '320 × 145 × 73 cm', priceDelta: 0 },
      { id: 'arc-400', label: 'Grand Arc 400', dimensions: '400 × 170 × 73 cm', priceDelta: 2800 },
    ],
  },
  {
    id: 'navigli-platform-bed',
    sku: 'MRS-BD-001',
    name: 'Navigli Sanctuary Bed',
    subtitle: 'Sweeping winged headboard with floating walnut',
    category: 'Beds',
    designer: 'Studio Mars Milano',
    origin: 'Meda, Lombardy',
    basePrice: 9600,
    image: './images/bed-sanctuary.jpg',
    badge: 'Signature Suite',
    leadTime: '7–9 Weeks',
    description:
      'An enveloping upholstered wall-to-wall headboard curves gently around floating smoked walnut nightstands, turning the master suite into a serene architectural sanctuary.',
    materials: ['Wool Bouclé', 'Smoked Oak'],
    frameDetails: 'Acoustic padded headboard wall panels with integrated smoked walnut trays',
    finishes: [
      { id: 'taupe-linen', name: 'Taupe Linen Bouclé', color: '#A99B8C', materialGroup: 'Wool Bouclé', priceDelta: 0 },
      { id: 'ivory-weave', name: 'Alabaster Weave', color: '#E8E2D8', materialGroup: 'Linen', priceDelta: 400 },
      { id: 'warm-grey', name: 'Stone Grey Wool', color: '#7D7670', materialGroup: 'Wool Bouclé', priceDelta: 550 },
    ],
    sizes: [
      { id: 'queen', label: 'Queen Architecture', dimensions: '320 × 228 × 108 cm', priceDelta: 0 },
      { id: 'king', label: 'King Sanctuary', dimensions: '360 × 238 × 108 cm', priceDelta: 1200 },
      { id: 'super-king', label: 'Emperor Wide', dimensions: '410 × 242 × 112 cm', priceDelta: 2600 },
    ],
  },
  {
    id: 'verona-penthouse-bed',
    sku: 'MRS-BD-002',
    name: 'Verona Espresso Bed',
    subtitle: 'Smoked oak plinth with saddle-leather wall panel',
    category: 'Beds',
    designer: 'Davide Conti',
    origin: 'Brianza, Italy',
    basePrice: 10900,
    image: './images/bed-penthouse.jpg',
    leadTime: '9 Weeks',
    description:
      'Tailored vertical stitching across rich espresso saddle leather meets a razor-clean smoked oak platform frame. Designed for moody penthouse suites with indirect architectural floor lighting.',
    materials: ['Aniline Leather', 'Smoked Oak', 'Antique Bronze'],
    frameDetails: 'Solid smoked European oak, optional recessed warm LED cove strip',
    finishes: [
      { id: 'espresso-leather', name: 'Espresso Saddle Leather', color: '#453027', materialGroup: 'Aniline Leather', priceDelta: 0 },
      { id: 'cognac-leather', name: 'Cognac Full-Grain', color: '#8C5230', materialGroup: 'Aniline Leather', priceDelta: 600 },
    ],
    sizes: [
      { id: 'king', label: 'King Platform', dimensions: '340 × 235 × 104 cm', priceDelta: 0 },
      { id: 'super-king', label: 'Penthouse Grand', dimensions: '390 × 240 × 104 cm', priceDelta: 1850 },
    ],
  },
  {
    id: 'tivoli-dining-monolith',
    sku: 'MRS-DN-001',
    name: 'Tivoli Oval Dining Table',
    subtitle: 'Sculpted honed Roman travertine monolith',
    category: 'Dining',
    designer: 'Elena Marchetti',
    origin: 'Carrara & Tivoli, Italy',
    basePrice: 16500,
    image: './images/dining-monolith.jpg',
    badge: 'Limited Quarry',
    leadTime: '10–12 Weeks',
    description:
      'Milled from solid blocks of open-pore honed Roman travertine, Tivoli rests upon twin fluted cylindrical columns. Each slab is individually numbered and sealed with an invisible matte stone guard.',
    materials: ['Roman Travertine', 'Antique Bronze'],
    frameDetails: 'Solid honed travertine top & fluted drums with concealed steel tension core',
    finishes: [
      { id: 'navona', name: 'Travertino Navona', color: '#DDD3C2', materialGroup: 'Roman Travertine', priceDelta: 0 },
      { id: 'silver', name: 'Silver Travertine', color: '#9D978F', materialGroup: 'Roman Travertine', priceDelta: 1900 },
    ],
    sizes: [
      { id: '240', label: '6–8 Guests (240 cm)', dimensions: '240 × 115 × 75 cm', priceDelta: 0 },
      { id: '300', label: '8–10 Guests (300 cm)', dimensions: '300 × 125 × 75 cm', priceDelta: 3600 },
      { id: '360', label: 'Banquet (360 cm)', dimensions: '360 × 135 × 75 cm', priceDelta: 6800 },
    ],
  },
  {
    id: 'duomo-sculptural-chair',
    sku: 'MRS-CH-001',
    name: 'Duomo Lounge Armchair',
    subtitle: 'Cantilevered brushed bronze sculptural shell',
    category: 'Seating',
    designer: 'Lorenzo Bellini',
    origin: 'Meda, Lombardy',
    basePrice: 4200,
    image: './images/armchair-sculptural.jpg',
    badge: 'Icon Piece',
    leadTime: '5–6 Weeks',
    description:
      'A continuous ribbon of hand-brushed antique bronze cradles a generous cocoon of deep espresso bouclé. Balanced to sit effortlessly in quiet reading corners, lobbies, or executive lounges.',
    materials: ['Wool Bouclé', 'Antique Bronze'],
    frameDetails: 'Lost-wax cast brushed bronze base, cold-cured polyurethane shell',
    finishes: [
      { id: 'espresso-boucle', name: 'Charcoal Espresso Bouclé', color: '#4B403A', materialGroup: 'Wool Bouclé', priceDelta: 0 },
      { id: 'ivory-boucle', name: 'Warm Ivory Bouclé', color: '#EBE4D8', materialGroup: 'Wool Bouclé', priceDelta: 150 },
      { id: 'saddle', name: 'Cognac Leather', color: '#935630', materialGroup: 'Aniline Leather', priceDelta: 900 },
    ],
    sizes: [
      { id: 'standard', label: 'Gallery Armchair', dimensions: '84 × 86 × 77 cm', priceDelta: 0 },
      { id: 'swivel', label: 'With Return Swivel', dimensions: '84 × 86 × 77 cm', priceDelta: 450 },
    ],
  },
  {
    id: 'palazzo-coffee-tables',
    sku: 'MRS-TB-001',
    name: 'Palazzo Interlocking Tables',
    subtitle: 'Roman travertine paired with bronze smoked glass',
    category: 'Tables',
    designer: 'Studio Mars Milano',
    origin: 'Vicenza, Italy',
    basePrice: 5400,
    image: './images/coffee-table.jpg',
    leadTime: '6 Weeks',
    description:
      'Architectural geometry meets tonal contrast. Low-lying porous travertine blocks interlock beneath beveled bronze-tinted smoked glass planes, creating layered reflections throughout the day.',
    materials: ['Roman Travertine', 'Antique Bronze'],
    frameDetails: 'Solid honed stone & 12 mm tempered smoked bronze glass',
    finishes: [
      { id: 'travertine-bronze', name: 'Navona & Bronze Glass', color: '#D8CEBD', materialGroup: 'Roman Travertine', priceDelta: 0 },
      { id: 'travertine-smoke', name: 'Noce Stone & Smoke Glass', color: '#8A7B6B', materialGroup: 'Roman Travertine', priceDelta: 700 },
    ],
    sizes: [
      { id: 'duo', label: 'Interlocking Duo', dimensions: '165 × 120 × 30 cm', priceDelta: 0 },
      { id: 'grand-set', label: 'Grand Trio Set', dimensions: '215 × 140 × 32 cm', priceDelta: 2100 },
    ],
  },
  {
    id: 'solis-alabaster-lamp',
    sku: 'MRS-LT-001',
    name: 'Solis Alabaster Floor Lamp',
    subtitle: 'Hand-carved glowing alabaster on arched bronze',
    category: 'Lighting',
    designer: 'Chiara Moretti',
    origin: 'Volterra, Tuscany',
    basePrice: 3150,
    image: './images/lighting-alabaster.jpg',
    badge: 'Artisan Lighting',
    leadTime: '4–5 Weeks',
    description:
      'Carved from a single vein of translucent Tuscan alabaster, the Solis dome emits a warm candle-like diffusion anchored by a tapering arched stem in patinated antique bronze.',
    materials: ['Antique Bronze', 'Roman Travertine'],
    frameDetails: 'Hand-patinated solid bronze stem, dimmable 2700K warm LED core',
    finishes: [
      { id: 'aged-bronze', name: 'Aged Antique Bronze', color: '#7D6247', materialGroup: 'Antique Bronze', priceDelta: 0 },
      { id: 'dark-burnished', name: 'Burnished Espresso Brass', color: '#3E3228', materialGroup: 'Antique Bronze', priceDelta: 250 },
    ],
    sizes: [
      { id: 'floor', label: 'Architectural Floor (168 cm)', dimensions: 'Ø 38 × 168 cm', priceDelta: 0 },
      { id: 'table', label: 'Sculptural Table (54 cm)', dimensions: 'Ø 28 × 54 cm', priceDelta: -950 },
    ],
  },
  {
    id: 'corrente-executive-desk',
    sku: 'MRS-OF-001',
    name: 'Corrente Executive Desk',
    subtitle: 'Smoked oak cantilever over travertine monolith',
    category: 'Office',
    designer: 'Matteo Ferretti',
    origin: 'Meda, Lombardy',
    basePrice: 11800,
    image: './images/office-executive.jpg',
    badge: 'Contract Division',
    leadTime: '8–10 Weeks',
    description:
      'Engineered for boardrooms and private executive suites. A razor-thick slab of brushed smoked oak cantilevers dramatically across a solid travertine leg, inset with a cognac saddle-leather blotter.',
    materials: ['Smoked Oak', 'Roman Travertine', 'Aniline Leather'],
    frameDetails: 'Smoked oak veneer over steel beam, solid stone pier, concealed cable channel',
    finishes: [
      { id: 'smoked-oak', name: 'Smoked Oak & Navona', color: '#42352C', materialGroup: 'Smoked Oak', priceDelta: 0 },
      { id: 'dark-walnut', name: 'Canaletto Walnut & Silver', color: '#5A4332', materialGroup: 'Smoked Oak', priceDelta: 900 },
    ],
    sizes: [
      { id: '220', label: 'Executive 220', dimensions: '220 × 100 × 75 cm', priceDelta: 0 },
      { id: '280', label: 'Boardroom 280', dimensions: '280 × 110 × 75 cm', priceDelta: 2400 },
    ],
  },
];

export const ATELIER_MATERIALS: AtelierMaterial[] = [
  {
    id: 'travertine',
    name: 'Roman Travertine',
    origin: 'Tivoli Quarries, Lazio',
    color: '#DDD3C2',
    description:
      'Honed open-pore limestone selected block by block for serene horizontal veining and architectural warmth.',
    patina: 'Sealed matte stone finish that preserves natural pores while resisting daily wear.',
    filterKey: 'Roman Travertine',
  },
  {
    id: 'leather',
    name: 'Aniline Saddle Leather',
    origin: 'Santeramo & Vicenza',
    color: '#9A5A32',
    description:
      'Full-grain Italian hides drum-dyed in warm cognac, tobacco, and espresso pigments with zero synthetic topcoat.',
    patina: 'Develops an unmistakable burnished sheen and softer drape with decades of living.',
    filterKey: 'Aniline Leather',
  },
  {
    id: 'boucle',
    name: 'Heavyweight Wool Bouclé',
    origin: 'Biella Textile Mills',
    color: '#E9E2D6',
    description:
      'Loomed from virgin merino wool and Belgian linen yarns to give sculptural forms tactile, light-catching depth.',
    patina: 'Naturally resilient looped weave engineered for both residential and boutique contract spaces.',
    filterKey: 'Wool Bouclé',
  },
  {
    id: 'oak',
    name: 'Fluted Smoked Oak',
    origin: 'Friuli Joinery',
    color: '#47392E',
    description:
      'Slow-kilned European oak thermo-treated to reveal rich umber grain, precision-milled in architectural fluting.',
    patina: 'Finished in ultra-matte natural oil that highlights depth under warm grazing light.',
    filterKey: 'Smoked Oak',
  },
  {
    id: 'bronze',
    name: 'Brushed Antique Bronze',
    origin: 'Lombardy Foundry',
    color: '#8E6E4E',
    description:
      'Solid architectural brass and bronze alloys hand-brushed and waxed for muted, non-reflective warmth.',
    patina: 'Subtle organic tonal darkening over time, honoring honest architectural metalwork.',
    filterKey: 'Antique Bronze',
  },
];

export const STUDIO_SCOPES: StudioScope[] = [
  {
    id: 'residence',
    label: 'Private Residence',
    headline: 'Whole-home interior architecture from shell to styling.',
    summary:
      'Our architects choreograph spatial flow, custom millwork, lighting scenes, stone cladding, and curated Italian furnishings into a cohesive private sanctuary.',
    image: './images/hero-living.jpg',
    timeline: '14–24 Weeks',
    investment: 'From $45,000',
    deliverables: [
      { item: 'Spatial Programming & 3D Architectural Renders', phase: 'Week 1–3' },
      { item: 'Physical Material Palette Box (Stone, Leather, Timber)', phase: 'Week 4' },
      { item: 'Bespoke Furniture, Lighting & Joinery Specification', phase: 'Week 5–8' },
      { item: 'White-Glove Global Logistics & On-Site Styling', phase: 'Final Phase' },
    ],
  },
  {
    id: 'commercial',
    label: 'Commercial Building',
    headline: 'Monumental lobbies, atriums & multi-unit developments.',
    summary:
      'Partnering with developers and architectural firms to design signature reception lobbies, amenity lounges, penthouses, and complete model residences.',
    image: './images/interior-lobby.jpg',
    timeline: '20–36 Weeks',
    investment: 'From $120,000',
    deliverables: [
      { item: 'Architectural Concept & Tenant Flow Strategy', phase: 'Phase 01' },
      { item: 'Contract-Grade Fire-Rated Upholstery & Stone Engineering', phase: 'Phase 02' },
      { item: 'Factory Production Oversight & CAD Documentation', phase: 'Phase 03' },
      { item: 'Turnkey Phased Building Installation', phase: 'Phase 04' },
    ],
  },
  {
    id: 'office',
    label: 'Executive Office',
    headline: 'Quietly commanding headquarters & boardroom suites.',
    summary:
      'We replace sterile corporate interiors with Milanese hospitality warmth — acoustic smoked-oak paneling, travertine conference monoliths, and ergonomic saddle-leather seating.',
    image: './images/office-executive.jpg',
    timeline: '10–18 Weeks',
    investment: 'From $35,000',
    deliverables: [
      { item: 'Executive Suite & Acoustic Layout Planning', phase: 'Week 1–2' },
      { item: 'Custom Cable-Integrated Desks & Library Shelving', phase: 'Week 3–6' },
      { item: 'Architectural Linear & Task Lighting Design', phase: 'Week 7–9' },
      { item: 'After-Hours Turnkey Installation & Handover', phase: 'Final Phase' },
    ],
  },
  {
    id: 'hospitality',
    label: 'Suites & Hospitality',
    headline: 'Unforgettable master suites, villas & boutique hotels.',
    summary:
      'Sensory lighting, custom upholstered platform beds, stone spa vanities, and curated art direction crafted to elevate guest permanence and brand value.',
    image: './images/bed-penthouse.jpg',
    timeline: '16–28 Weeks',
    investment: 'From $75,000',
    deliverables: [
      { item: 'Guest Journey & Suite Typology Architecture', phase: 'Phase 01' },
      { item: 'Bespoke Headboard Walls & Integrated Millwork', phase: 'Phase 02' },
      { item: 'FF&E Procurement, Drapery & Italian Linens', phase: 'Phase 03' },
      { item: 'Opening Art Direction & Photographic Dressing', phase: 'Phase 04' },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Spatial Discovery',
    desc: 'Private briefing covering your architecture, floor plans, light orientation, lifestyle, and target timeline.',
  },
  {
    num: '02',
    title: 'Material Curation',
    desc: 'Photorealistic 3D scenes paired with physical travertine, bouclé, smoked oak, and leather sample boxes.',
  },
  {
    num: '03',
    title: 'Bespoke Fabrication',
    desc: 'Every sofa, bed, stone table, and millwork element is produced to exact architectural millimeter tolerances.',
  },
  {
    num: '04',
    title: 'White-Glove Handover',
    desc: 'Dedicated installation team handles placement, lighting calibration, stone sealing, and final editorial styling.',
  },
];

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Lightweight CSV/JSON importer helper so the company catalogue
 * can be dropped directly into the storefront during presentations.
 */
export function parseImportedCatalog(rawText: string, fileName: string): Product[] {
  const trimmed = rawText.trim();
  if (fileName.toLowerCase().endsWith('.json') || trimmed.startsWith('[')) {
    const parsed = JSON.parse(trimmed);
    if (!Array.isArray(parsed)) {
      throw new Error('JSON catalogue must be an array of product objects.');
    }
    return parsed.map((row, idx) => normalizeRow(row, idx));
  }

  // Simple CSV parser supporting quoted commas
  const lines = trimmed.split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) {
    throw new Error('CSV must include a header row and at least one product row.');
  }
  const headers = splitCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
  return lines.slice(1).map((line, idx) => {
    const values = splitCsvLine(line);
    const record: Record<string, string> = {};
    headers.forEach((h, i) => {
      record[h] = (values[i] ?? '').trim();
    });
    return normalizeRow(record, idx);
  });
}

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

function normalizeRow(row: Record<string, unknown>, idx: number): Product {
  const str = (key: string, fallback: string) =>
    typeof row[key] === 'string' && (row[key] as string).trim()
      ? (row[key] as string).trim()
      : fallback;
  const priceRaw = Number(row.price ?? row.basePrice ?? 4500);
  const allowedCategories: Exclude<Category, 'All'>[] = [
    'Sofas',
    'Beds',
    'Dining',
    'Seating',
    'Tables',
    'Lighting',
    'Office',
  ];
  const rawCat = str('category', 'Sofas');
  const category = (allowedCategories.find((c) => c.toLowerCase() === rawCat.toLowerCase()) ??
    'Sofas') as Exclude<Category, 'All'>;

  const fallbackImages: Record<Exclude<Category, 'All'>, string> = {
    Sofas: './images/sofa-cognac.jpg',
    Beds: './images/bed-sanctuary.jpg',
    Dining: './images/dining-monolith.jpg',
    Seating: './images/armchair-sculptural.jpg',
    Tables: './images/coffee-table.jpg',
    Lighting: './images/lighting-alabaster.jpg',
    Office: './images/office-executive.jpg',
  };

  return {
    id: `imported-${Date.now()}-${idx}`,
    sku: str('sku', `MRS-IMP-${String(idx + 1).padStart(3, '0')}`),
    name: str('name', `Imported Piece ${idx + 1}`),
    subtitle: str('subtitle', 'Custom company catalogue edition'),
    category,
    designer: str('designer', 'Company Collection'),
    origin: str('origin', 'Italian Atelier'),
    basePrice: Number.isFinite(priceRaw) && priceRaw > 0 ? priceRaw : 4500,
    image: str('image', fallbackImages[category]),
    badge: str('badge', 'Uploaded'),
    leadTime: str('leadtime', str('leadTime', '6–8 Weeks')),
    description: str(
      'description',
      'Imported directly from your company catalogue into the Mars Atelier storefront.'
    ),
    materials: ['Wool Bouclé', 'Smoked Oak'],
    frameDetails: 'See company specification sheet for structural details',
    finishes: [
      { id: 'std', name: 'Standard Finish', color: '#D8CEBD', materialGroup: 'Standard', priceDelta: 0 },
      { id: 'dark', name: 'Espresso Option', color: '#473B34', materialGroup: 'Premium', priceDelta: 450 },
    ],
    sizes: [
      { id: 'std', label: 'Standard', dimensions: str('dimensions', 'Custom Spec'), priceDelta: 0 },
    ],
  };
}
