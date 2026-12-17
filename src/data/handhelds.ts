export interface HandheldSpec {
  slug: string;
  name: string;
  shortName: string;
  brand: string;
  releaseYear: number;
  widthMm: number;
  heightMm: number;
  /** Flat chassis thickness without analog sticks or rear triggers */
  bodyThickMm: number;
  /** Total thickness including sticks / ergonomic grips */
  maxThickMm: number;
  weightG: number;
  screenIn: number;
  aspectRatio: '16:9' | '16:10' | '4:3' | '3:2' | '10:9';
  resolution: string;
  refreshHz: number;
  panelType: string;
  batteryWh: number;
  priceUsd: number;
  /** Visual silhouette style for SVG rendering */
  formFactor: 'joycon' | 'ergo-pc' | 'compact' | 'clamshell' | 'vertical' | 'portal';
  /** Corner radius in mm for accurate 1:1 visual outline */
  cornerRadiusMm: number;
  accentHex: string;
  tagline: string;
  bestFor: string;
  skipIf: string;
  caseFitNote: string;
  affiliateSlug: string;
}

export interface ReferenceObject {
  id: string;
  name: string;
  widthMm: number;
  heightMm: number;
  thickMm: number;
  weightG: number;
}

export const REFERENCE_OBJECTS: ReferenceObject[] = [
  { id: 'none', name: 'No Reference', widthMm: 0, heightMm: 0, thickMm: 0, weightG: 0 },
  { id: 'credit-card', name: 'Credit Card (ISO 7810)', widthMm: 85.6, heightMm: 53.98, thickMm: 0.76, weightG: 5 },
  { id: 'iphone-16-pro', name: 'iPhone 16 Pro', widthMm: 149.6, heightMm: 71.5, thickMm: 8.25, weightG: 199 },
  { id: 'dollar-bill', name: 'US Dollar Bill', widthMm: 156.0, heightMm: 66.3, thickMm: 0.11, weightG: 1 },
];

/**
 * Single canonical truth table for Switch2Size.
 * Dimensions verified against official manufacturer spec sheets (width x height x thickness in mm, weight in grams).
 */
export const HANDHELDS: HandheldSpec[] = [
  {
    slug: 'switch-2',
    name: 'Nintendo Switch 2',
    shortName: 'Switch 2',
    brand: 'Nintendo',
    releaseYear: 2025,
    widthMm: 271.8,
    heightMm: 115.6,
    bodyThickMm: 13.9,
    maxThickMm: 31.4,
    weightG: 534,
    screenIn: 7.9,
    aspectRatio: '16:9',
    resolution: '1920×1080',
    refreshHz: 120,
    panelType: 'HDR10 LCD',
    batteryWh: 19.3,
    priceUsd: 449,
    formFactor: 'joycon',
    cornerRadiusMm: 15,
    accentHex: '#E60012',
    tagline: 'Thin 13.9 mm magnetic Joy-Con 2 slate with a 7.9" 1080p 120Hz display.',
    bestFor: 'Nintendo exclusives, local tabletop multiplayer, and slim backpack carry.',
    skipIf: 'You already own a huge Steam library or want deep sculpted palm grips without an add-on grip case.',
    caseFitNote: 'Requires a dedicated 280+ mm wide Switch 2 case; original Switch OLED cases are ~30 mm too short.',
    affiliateSlug: 'switch-2-case',
  },
  {
    slug: 'steam-deck-oled',
    name: 'Steam Deck OLED',
    shortName: 'Steam Deck OLED',
    brand: 'Valve',
    releaseYear: 2023,
    widthMm: 298.0,
    heightMm: 117.0,
    bodyThickMm: 24.0,
    maxThickMm: 49.0,
    weightG: 640,
    screenIn: 7.4,
    aspectRatio: '16:10',
    resolution: '1280×800',
    refreshHz: 90,
    panelType: 'HDR OLED',
    batteryWh: 50.0,
    priceUsd: 549,
    formFactor: 'ergo-pc',
    cornerRadiusMm: 18,
    accentHex: '#0EA5E9',
    tagline: 'Wide ergonomic PC handheld with dual trackpads and a 90Hz HDR OLED screen.',
    bestFor: 'Steam library gamers who value long battery life, deep grips, and instant suspend/resume.',
    skipIf: 'You want a slim, coat-pocketable handheld or need native anti-cheat Windows multiplayer.',
    caseFitNote: 'Ships with Valve hardshell case (330 mm wide); slim sleeves like Tomtoc save ~40% bag volume.',
    affiliateSlug: 'steam-deck-case',
  },
  {
    slug: 'switch-oled',
    name: 'Nintendo Switch OLED',
    shortName: 'Switch OLED',
    brand: 'Nintendo',
    releaseYear: 2021,
    widthMm: 242.0,
    heightMm: 102.0,
    bodyThickMm: 13.9,
    maxThickMm: 28.4,
    weightG: 420,
    screenIn: 7.0,
    aspectRatio: '16:9',
    resolution: '1280×720',
    refreshHz: 60,
    panelType: 'OLED',
    batteryWh: 16.0,
    priceUsd: 349,
    formFactor: 'joycon',
    cornerRadiusMm: 14,
    accentHex: '#EF4444',
    tagline: 'Ultra-slim 420 g 7-inch OLED benchmark for classic Switch portability.',
    bestFor: 'Budget-conscious Nintendo players who prioritize lightweight travel and true OLED blacks.',
    skipIf: 'You are buying new in 2026 and want 1080p 120Hz performance plus upcoming Switch 2 exclusives.',
    caseFitNote: 'Fits virtually every standard 255 mm Switch travel pouch; will NOT fit the wider Switch 2.',
    affiliateSlug: 'switch-2-case',
  },
  {
    slug: 'switch-lite',
    name: 'Nintendo Switch Lite',
    shortName: 'Switch Lite',
    brand: 'Nintendo',
    releaseYear: 2019,
    widthMm: 208.0,
    heightMm: 91.1,
    bodyThickMm: 13.9,
    maxThickMm: 28.4,
    weightG: 275,
    screenIn: 5.5,
    aspectRatio: '16:9',
    resolution: '1280×720',
    refreshHz: 60,
    panelType: 'LCD',
    batteryWh: 13.6,
    priceUsd: 199,
    formFactor: 'compact',
    cornerRadiusMm: 14,
    accentHex: '#F59E0B',
    tagline: '275 g featherweight unibody handheld that actually fits in a jacket pocket.',
    bestFor: 'Daily commuters, smaller hands, and zero-fuss handheld-only gaming.',
    skipIf: 'You ever plan to dock to a TV or want a large screen for text-heavy RPGs.',
    caseFitNote: 'Compact 220 mm slim cases work great; roughly half the total volume of a Steam Deck.',
    affiliateSlug: 'switch-2-case',
  },
  {
    slug: 'rog-ally-x',
    name: 'ASUS ROG Ally X',
    shortName: 'ROG Ally X',
    brand: 'ASUS',
    releaseYear: 2024,
    widthMm: 280.0,
    heightMm: 111.0,
    bodyThickMm: 24.7,
    maxThickMm: 36.9,
    weightG: 678,
    screenIn: 7.0,
    aspectRatio: '16:9',
    resolution: '1920×1080',
    refreshHz: 120,
    panelType: 'VRR IPS LCD',
    batteryWh: 80.0,
    priceUsd: 799,
    formFactor: 'ergo-pc',
    cornerRadiusMm: 16,
    accentHex: '#8B5CF6',
    tagline: '80Wh battery powerhouse running Windows 11 with a 1080p 120Hz VRR screen.',
    bestFor: 'AAA PC gamers who need Game Pass, anti-cheat multiplayer, and 80Wh endurance.',
    skipIf: '678 g feels heavy on your wrists or you dislike managing Windows updates on a handheld.',
    caseFitNote: 'Thicker grips than the original ROG Ally (36.9 mm vs 32.4 mm); buy an Ally X-specific hard case.',
    affiliateSlug: 'pc-handheld-case',
  },
  {
    slug: 'legion-go',
    name: 'Lenovo Legion Go',
    shortName: 'Legion Go',
    brand: 'Lenovo',
    releaseYear: 2023,
    widthMm: 299.0,
    heightMm: 131.0,
    bodyThickMm: 20.1,
    maxThickMm: 41.0,
    weightG: 854,
    screenIn: 8.8,
    aspectRatio: '16:10',
    resolution: '2560×1600',
    refreshHz: 144,
    panelType: 'IPS LCD',
    batteryWh: 49.2,
    priceUsd: 699,
    formFactor: 'joycon',
    cornerRadiusMm: 12,
    accentHex: '#DC2626',
    tagline: 'Massive 8.8" tablet-sized PC handheld with detachable FPS-mode controllers.',
    bestFor: 'Couch and desk gamers who want the biggest handheld screen available.',
    skipIf: 'You play lying down in bed or commute daily — 854 g causes wrist fatigue within 20 minutes.',
    caseFitNote: 'Requires oversized 320×150 mm hard cases; will not fit standard Steam Deck bags.',
    affiliateSlug: 'pc-handheld-case',
  },
  {
    slug: 'playstation-portal',
    name: 'PlayStation Portal',
    shortName: 'PS Portal',
    brand: 'Sony',
    releaseYear: 2023,
    widthMm: 337.0,
    heightMm: 150.0,
    bodyThickMm: 18.0,
    maxThickMm: 95.0,
    weightG: 529,
    screenIn: 8.0,
    aspectRatio: '16:9',
    resolution: '1920×1080',
    refreshHz: 60,
    panelType: 'IPS LCD',
    batteryWh: 16.6,
    priceUsd: 199,
    formFactor: 'portal',
    cornerRadiusMm: 16,
    accentHex: '#2563EB',
    tagline: 'Full DualSense controller split around an 8-inch 1080p PS5 streaming screen.',
    bestFor: 'PS5 owners who want true DualSense haptics on the couch for $199.',
    skipIf: 'You want offline native gaming on flights — it is strictly a Wi-Fi Remote Play / Cloud device.',
    caseFitNote: 'Its 337 mm width and 95 mm DualSense grip depth demand a deep molded Portal-only case.',
    affiliateSlug: 'ps-portal-case',
  },
  {
    slug: 'steam-deck-lcd',
    name: 'Steam Deck LCD',
    shortName: 'Steam Deck LCD',
    brand: 'Valve',
    releaseYear: 2022,
    widthMm: 298.0,
    heightMm: 117.0,
    bodyThickMm: 24.0,
    maxThickMm: 49.0,
    weightG: 669,
    screenIn: 7.0,
    aspectRatio: '16:10',
    resolution: '1280×800',
    refreshHz: 60,
    panelType: 'IPS LCD',
    batteryWh: 40.0,
    priceUsd: 399,
    formFactor: 'ergo-pc',
    cornerRadiusMm: 18,
    accentHex: '#64748B',
    tagline: 'Identical outer shell to Steam Deck OLED, 29 g heavier with a 7.0" 60Hz LCD.',
    bestFor: 'Entry-level PC handheld buyers hunting the lowest $399 SteamOS price.',
    skipIf: 'You can stretch $150 for the Steam Deck OLED — better battery, lighter weight, and sharper screen.',
    caseFitNote: 'Uses the exact same 298×117×49 mm cases and skins as the Steam Deck OLED.',
    affiliateSlug: 'steam-deck-case',
  },
  {
    slug: 'switch-v2',
    name: 'Nintendo Switch (V1 / V2)',
    shortName: 'Switch V2',
    brand: 'Nintendo',
    releaseYear: 2019,
    widthMm: 239.0,
    heightMm: 102.0,
    bodyThickMm: 13.9,
    maxThickMm: 28.4,
    weightG: 398,
    screenIn: 6.2,
    aspectRatio: '16:9',
    resolution: '1280×720',
    refreshHz: 60,
    panelType: 'LCD',
    batteryWh: 16.0,
    priceUsd: 299,
    formFactor: 'joycon',
    cornerRadiusMm: 14,
    accentHex: '#F97316',
    tagline: 'The original 239 mm hybrid console — 33 mm narrower than Switch 2.',
    bestFor: 'Existing owners measuring how much bigger the Switch 2 upgrade feels in hand.',
    skipIf: 'You are buying new; Switch OLED or Switch 2 offer dramatically larger, brighter displays.',
    caseFitNote: '3 mm narrower than Switch OLED, 32.8 mm narrower than Switch 2.',
    affiliateSlug: 'switch-2-case',
  },
  {
    slug: 'rog-ally-z1e',
    name: 'ASUS ROG Ally (Z1 Extreme)',
    shortName: 'ROG Ally Z1E',
    brand: 'ASUS',
    releaseYear: 2023,
    widthMm: 280.0,
    heightMm: 111.0,
    bodyThickMm: 21.2,
    maxThickMm: 32.4,
    weightG: 608,
    screenIn: 7.0,
    aspectRatio: '16:9',
    resolution: '1920×1080',
    refreshHz: 120,
    panelType: 'VRR IPS LCD',
    batteryWh: 40.0,
    priceUsd: 599,
    formFactor: 'ergo-pc',
    cornerRadiusMm: 16,
    accentHex: '#A855F7',
    tagline: '70 g lighter and 4.5 mm thinner than Ally X, with a smaller 40Wh battery.',
    bestFor: 'Deal hunters who play mostly plugged in near an outlet.',
    skipIf: 'You need >2 hours of unplugged AAA play — the 80Wh Ally X doubles real-world runtime.',
    caseFitNote: 'Thinner than Ally X; check case depth before reusing an Ally Z1E pouch for Ally X.',
    affiliateSlug: 'pc-handheld-case',
  },
  {
    slug: 'legion-go-s',
    name: 'Lenovo Legion Go S',
    shortName: 'Legion Go S',
    brand: 'Lenovo',
    releaseYear: 2025,
    widthMm: 299.0,
    heightMm: 127.6,
    bodyThickMm: 22.6,
    maxThickMm: 43.4,
    weightG: 730,
    screenIn: 8.0,
    aspectRatio: '16:10',
    resolution: '1920×1200',
    refreshHz: 120,
    panelType: 'VRR IPS LCD',
    batteryWh: 55.5,
    priceUsd: 599,
    formFactor: 'ergo-pc',
    cornerRadiusMm: 17,
    accentHex: '#10B981',
    tagline: 'Unibody 8-inch 120Hz VRR handheld available with official SteamOS.',
    bestFor: 'Gamers who want a larger 8" SteamOS screen without the 854 g Legion Go bulk.',
    skipIf: 'You want OLED contrast or a lighter sub-550 g travel profile like Switch 2.',
    caseFitNote: 'Nearly as wide as Steam Deck (299 mm) and 10.6 mm taller; needs an 8-inch class case.',
    affiliateSlug: 'pc-handheld-case',
  },
  {
    slug: 'msi-claw-8-ai-plus',
    name: 'MSI Claw 8 AI+',
    shortName: 'MSI Claw 8 AI+',
    brand: 'MSI',
    releaseYear: 2025,
    widthMm: 299.0,
    heightMm: 126.0,
    bodyThickMm: 24.0,
    maxThickMm: 36.0,
    weightG: 795,
    screenIn: 8.0,
    aspectRatio: '16:10',
    resolution: '1920×1200',
    refreshHz: 120,
    panelType: 'VRR IPS LCD',
    batteryWh: 80.0,
    priceUsd: 899,
    formFactor: 'ergo-pc',
    cornerRadiusMm: 16,
    accentHex: '#D97706',
    tagline: 'Lunar Lake 8-inch 120Hz VRR flagship packing an 80Wh battery at 795 g.',
    bestFor: 'High-budget PC handheld users wanting 8" visuals plus 80Wh battery life.',
    skipIf: 'Price-to-weight matters — it costs $450 more and weighs 261 g more than Switch 2.',
    caseFitNote: 'Same 299 mm footprint as Legion Go S; verify 126 mm vertical clearance.',
    affiliateSlug: 'pc-handheld-case',
  },
  {
    slug: 'retroid-pocket-5',
    name: 'Retroid Pocket 5',
    shortName: 'Retroid Pocket 5',
    brand: 'Retroid',
    releaseYear: 2024,
    widthMm: 199.2,
    heightMm: 78.5,
    bodyThickMm: 15.6,
    maxThickMm: 25.0,
    weightG: 280,
    screenIn: 5.5,
    aspectRatio: '16:9',
    resolution: '1920×1080',
    refreshHz: 60,
    panelType: 'AMOLED',
    batteryWh: 19.0,
    priceUsd: 219,
    formFactor: 'compact',
    cornerRadiusMm: 15,
    accentHex: '#14B8A6',
    tagline: 'Pocketable 280 g 1080p AMOLED Android handheld — narrower than Switch Lite.',
    bestFor: 'Retro emulation up to PS2/GameCube and cloud streaming in a true pocketable shell.',
    skipIf: 'You want native Nintendo Switch 2 or modern AAA PC games.',
    caseFitNote: 'Fits Switch Lite slim pouches with room to spare.',
    affiliateSlug: 'retro-case',
  },
  {
    slug: 'ayaneo-pocket-evo',
    name: 'AYANEO Pocket EVO',
    shortName: 'Pocket EVO',
    brand: 'AYANEO',
    releaseYear: 2024,
    widthMm: 260.5,
    heightMm: 100.0,
    bodyThickMm: 17.0,
    maxThickMm: 28.0,
    weightG: 478,
    screenIn: 7.0,
    aspectRatio: '16:9',
    resolution: '1920×1080',
    refreshHz: 165,
    panelType: 'HDR OLED',
    batteryWh: 33.1,
    priceUsd: 499,
    formFactor: 'ergo-pc',
    cornerRadiusMm: 16,
    accentHex: '#EC4899',
    tagline: '7-inch 165Hz OLED Android powerhouse that sits right between Switch OLED and Switch 2.',
    bestFor: 'High-refresh cloud streaming (Moonlight/GeForce NOW) and high-end Android emulation.',
    skipIf: 'You want native PC Steam games without streaming from a desktop.',
    caseFitNote: '260.5 mm width fits larger Switch OLED hard cases with molded stick wells.',
    affiliateSlug: 'retro-case',
  },
  {
    slug: 'analogue-pocket',
    name: 'Analogue Pocket',
    shortName: 'Analogue Pocket',
    brand: 'Analogue',
    releaseYear: 2021,
    widthMm: 88.0,
    heightMm: 149.0,
    bodyThickMm: 22.0,
    maxThickMm: 22.0,
    weightG: 275,
    screenIn: 3.5,
    aspectRatio: '10:9',
    resolution: '1600×1440',
    refreshHz: 60,
    panelType: 'LTPS LCD',
    batteryWh: 16.0,
    priceUsd: 219,
    formFactor: 'vertical',
    cornerRadiusMm: 8,
    accentHex: '#6366F1',
    tagline: 'Vertical FPGA Game Boy tribute — nearly the exact height of an iPhone 16 Pro.',
    bestFor: 'Original GB/GBC/GBA cartridge collectors who want razor-sharp 1600×1440 pixels.',
    skipIf: 'You want widescreen modern 3D games or analog sticks.',
    caseFitNote: 'Vertical 149×88 mm footprint fits dedicated hard clamshell cases.',
    affiliateSlug: 'retro-case',
  },
  {
    slug: 'ps-vita-2000',
    name: 'PlayStation Vita (2000 Slim)',
    shortName: 'PS Vita Slim',
    brand: 'Sony',
    releaseYear: 2013,
    widthMm: 183.6,
    heightMm: 85.1,
    bodyThickMm: 15.0,
    maxThickMm: 21.0,
    weightG: 219,
    screenIn: 5.0,
    aspectRatio: '16:9',
    resolution: '960×544',
    refreshHz: 60,
    panelType: 'IPS LCD',
    batteryWh: 8.2,
    priceUsd: 160,
    formFactor: 'compact',
    cornerRadiusMm: 20,
    accentHex: '#0284C7',
    tagline: '219 g classic pocket benchmark — shows just how huge modern 8-inch handhelds have grown.',
    bestFor: 'Nostalgia scale reference and true jeans-pocket retro portability.',
    skipIf: 'You want modern performance or 1080p visuals.',
    caseFitNote: '88 mm narrower than Switch 2; easily slides into a small sleeve.',
    affiliateSlug: 'retro-case',
  },
  {
    slug: 'new-3ds-xl',
    name: 'Nintendo New 3DS XL (Open)',
    shortName: 'New 3DS XL',
    brand: 'Nintendo',
    releaseYear: 2015,
    widthMm: 160.0,
    heightMm: 175.0,
    bodyThickMm: 21.5,
    maxThickMm: 21.5,
    weightG: 329,
    screenIn: 4.88,
    aspectRatio: '16:9',
    resolution: '800×240',
    refreshHz: 60,
    panelType: '3D LCD',
    batteryWh: 6.5,
    priceUsd: 240,
    formFactor: 'clamshell',
    cornerRadiusMm: 12,
    accentHex: '#E11D48',
    tagline: 'Dual-screen clamshell legend: 160×93.5 mm folded, 175 mm tall when opened.',
    bestFor: 'Comparing classic Nintendo foldable pocketability against the 271.8 mm Switch 2.',
    skipIf: 'You only play modern single-screen HD titles.',
    caseFitNote: 'Folds down to 160×93.5×21.5 mm — 41% narrower than Switch 2.',
    affiliateSlug: 'retro-case',
  },
  {
    slug: 'gba-sp',
    name: 'Game Boy Advance SP (Open)',
    shortName: 'GBA SP',
    brand: 'Nintendo',
    releaseYear: 2003,
    widthMm: 82.0,
    heightMm: 158.0,
    bodyThickMm: 24.3,
    maxThickMm: 24.3,
    weightG: 143,
    screenIn: 2.9,
    aspectRatio: '3:2',
    resolution: '240×160',
    refreshHz: 60,
    panelType: 'Backlit LCD',
    batteryWh: 2.3,
    priceUsd: 110,
    formFactor: 'clamshell',
    cornerRadiusMm: 7,
    accentHex: '#475569',
    tagline: '143 g square-folded icon (82×84.6 mm closed) — 3.7× lighter than Switch 2.',
    bestFor: 'Visualizing 22 years of handheld size evolution side by side.',
    skipIf: 'You need modern controls or a large display.',
    caseFitNote: 'Smaller than a deck of playing cards when closed.',
    affiliateSlug: 'retro-case',
  },
];

export const HANDHELD_MAP = new Map<string, HandheldSpec>(HANDHELDS.map((h) => [h.slug, h]));

export function getHandheld(slug: string): HandheldSpec | undefined {
  return HANDHELD_MAP.get(slug);
}

export function mmToIn(mm: number): string {
  return (mm / 25.4).toFixed(2);
}

export function gToOz(g: number): string {
  return (g / 28.3495).toFixed(1);
}

/** Calculate exact physical screen width & height in mm from diagonal inches & aspect ratio */
export function getScreenDimensionsMm(h: HandheldSpec): { wMm: number; hMm: number; areaCm2: number } {
  const [aw, ah] = h.aspectRatio.split(':').map(Number);
  const diagMm = h.screenIn * 25.4;
  const k = diagMm / Math.hypot(aw, ah);
  const wMm = aw * k;
  const hMm = ah * k;
  return {
    wMm: Number(wMm.toFixed(1)),
    hMm: Number(hMm.toFixed(1)),
    areaCm2: Number(((wMm * hMm) / 100).toFixed(1)),
  };
}

export interface ComparisonDelta {
  widthDiffMm: number;
  widthPct: number;
  heightDiffMm: number;
  heightPct: number;
  bodyThickDiffMm: number;
  maxThickDiffMm: number;
  weightDiffG: number;
  weightPct: number;
  screenAreaA: number;
  screenAreaB: number;
  screenAreaPct: number;
  footprintAreaA: number;
  footprintAreaB: number;
  footprintPct: number;
  morePortable: HandheldSpec;
  biggerScreen: HandheldSpec;
  headlineVerdict: string;
}

export function compareHandhelds(a: HandheldSpec, b: HandheldSpec): ComparisonDelta {
  const sA = getScreenDimensionsMm(a);
  const sB = getScreenDimensionsMm(b);
  const widthDiffMm = Number((a.widthMm - b.widthMm).toFixed(1));
  const widthPct = Math.round(((a.widthMm - b.widthMm) / b.widthMm) * 100);
  const heightDiffMm = Number((a.heightMm - b.heightMm).toFixed(1));
  const heightPct = Math.round(((a.heightMm - b.heightMm) / b.heightMm) * 100);
  const bodyThickDiffMm = Number((a.bodyThickMm - b.bodyThickMm).toFixed(1));
  const maxThickDiffMm = Number((a.maxThickMm - b.maxThickMm).toFixed(1));
  const weightDiffG = a.weightG - b.weightG;
  const weightPct = Math.round(((a.weightG - b.weightG) / b.weightG) * 100);
  const screenAreaPct = Math.round(((sA.areaCm2 - sB.areaCm2) / sB.areaCm2) * 100);
  const footprintAreaA = Number(((a.widthMm * a.heightMm) / 100).toFixed(1));
  const footprintAreaB = Number(((b.widthMm * b.heightMm) / 100).toFixed(1));
  const footprintPct = Math.round(((footprintAreaA - footprintAreaB) / footprintAreaB) * 100);

  // Lower volume * weight score = more portable
  const scoreA = a.widthMm * a.heightMm * a.maxThickMm * 0.000001 + a.weightG * 0.6;
  const scoreB = b.widthMm * b.heightMm * b.maxThickMm * 0.000001 + b.weightG * 0.6;
  const morePortable = scoreA <= scoreB ? a : b;
  const biggerScreen = sA.areaCm2 >= sB.areaCm2 ? a : b;

  const wWord = widthDiffMm === 0 ? 'the exact same width as' : widthDiffMm > 0 ? `${Math.abs(widthDiffMm)} mm wider than` : `${Math.abs(widthDiffMm)} mm narrower than`;
  const gWord = weightDiffG === 0 ? 'the same weight' : weightDiffG > 0 ? `${Math.abs(weightDiffG)} g heavier` : `${Math.abs(weightDiffG)} g lighter`;
  const scWord = screenAreaPct === 0 ? 'identical display area' : screenAreaPct > 0 ? `${Math.abs(screenAreaPct)}% more screen area` : `${Math.abs(screenAreaPct)}% less screen area`;

  const headlineVerdict = `${a.shortName} is ${wWord} ${b.shortName} and ${gWord}, with ${scWord} (${a.screenIn}" vs ${b.screenIn}").`;

  return {
    widthDiffMm,
    widthPct,
    heightDiffMm,
    heightPct,
    bodyThickDiffMm,
    maxThickDiffMm,
    weightDiffG,
    weightPct,
    screenAreaA: sA.areaCm2,
    screenAreaB: sB.areaCm2,
    screenAreaPct,
    footprintAreaA,
    footprintAreaB,
    footprintPct,
    morePortable,
    biggerScreen,
    headlineVerdict,
  };
}

export interface MatchupPair {
  pairSlug: string;
  aSlug: string;
  bSlug: string;
  a: HandheldSpec;
  b: HandheldSpec;
  priority: number;
}

const CROSS_PAIRS: [string, string][] = [
  ['steam-deck-oled', 'rog-ally-x'],
  ['steam-deck-oled', 'switch-oled'],
  ['steam-deck-oled', 'legion-go'],
  ['steam-deck-oled', 'playstation-portal'],
  ['steam-deck-oled', 'switch-lite'],
  ['steam-deck-oled', 'legion-go-s'],
  ['steam-deck-oled', 'msi-claw-8-ai-plus'],
  ['steam-deck-oled', 'rog-ally-z1e'],
  ['steam-deck-oled', 'steam-deck-lcd'],
  ['switch-oled', 'switch-lite'],
  ['switch-oled', 'switch-v2'],
  ['switch-oled', 'rog-ally-x'],
  ['switch-oled', 'legion-go'],
  ['switch-oled', 'playstation-portal'],
  ['switch-oled', 'retroid-pocket-5'],
  ['rog-ally-x', 'legion-go'],
  ['rog-ally-x', 'legion-go-s'],
  ['rog-ally-x', 'msi-claw-8-ai-plus'],
  ['rog-ally-x', 'rog-ally-z1e'],
  ['rog-ally-x', 'playstation-portal'],
  ['legion-go', 'legion-go-s'],
  ['legion-go', 'msi-claw-8-ai-plus'],
  ['legion-go', 'playstation-portal'],
  ['switch-lite', 'retroid-pocket-5'],
  ['switch-lite', 'ps-vita-2000'],
  ['switch-lite', 'new-3ds-xl'],
  ['retroid-pocket-5', 'ayaneo-pocket-evo'],
  ['analogue-pocket', 'gba-sp'],
];

export function getAllMatchupPairs(): MatchupPair[] {
  const seen = new Set<string>();
  const out: MatchupPair[] = [];

  const pushPair = (aSlug: string, bSlug: string, priority: number) => {
    const key = `${aSlug}-vs-${bSlug}`;
    if (seen.has(key) || aSlug === bSlug) return;
    const a = HANDHELD_MAP.get(aSlug);
    const b = HANDHELD_MAP.get(bSlug);
    if (!a || !b) return;
    seen.add(key);
    out.push({ pairSlug: key, aSlug, bSlug, a, b, priority });
  };

  // Priority 1: Switch 2 vs every single handheld in the database
  for (const h of HANDHELDS) {
    if (h.slug !== 'switch-2') {
      pushPair('switch-2', h.slug, 1);
    }
  }

  // Priority 2: High-search cross-handheld matchups
  for (const [a, b] of CROSS_PAIRS) {
    pushPair(a, b, 2);
  }

  return out;
}

export const HERO_QUICK_PAIRS: { a: string; b: string; label: string }[] = [
  { a: 'switch-2', b: 'steam-deck-oled', label: 'Switch 2 vs Steam Deck OLED' },
  { a: 'switch-2', b: 'switch-oled', label: 'Switch 2 vs Switch OLED' },
  { a: 'switch-2', b: 'switch-lite', label: 'Switch 2 vs Switch Lite' },
  { a: 'switch-2', b: 'rog-ally-x', label: 'Switch 2 vs ROG Ally X' },
  { a: 'switch-2', b: 'legion-go', label: 'Switch 2 vs Legion Go' },
  { a: 'switch-2', b: 'playstation-portal', label: 'Switch 2 vs PS Portal' },
];
