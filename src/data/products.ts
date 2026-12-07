import { OrderRecord, Product, SizeMeasurement, UserProfile } from '../types/store';

export const FREE_SHIPPING_THRESHOLD = 3000;
export const STANDARD_SHIPPING_FEE = 120;

export function formatTaka(amount: number): string {
  return `৳${Math.round(amount).toLocaleString('en-US')}`;
}

const STANDARD_TOPS_CHART: SizeMeasurement[] = [
  { size: 'XS', chest: '104 cm', shoulder: '45 cm', length: '66 cm' },
  { size: 'S', chest: '110 cm', shoulder: '47 cm', length: '68 cm' },
  { size: 'M', chest: '116 cm', shoulder: '49 cm', length: '70 cm' },
  { size: 'L', chest: '122 cm', shoulder: '51 cm', length: '72 cm' },
  { size: 'XL', chest: '128 cm', shoulder: '53 cm', length: '74 cm' },
];

const OVERCOAT_CHART: SizeMeasurement[] = [
  { size: 'XS', chest: '112 cm', shoulder: '47 cm', length: '112 cm' },
  { size: 'S', chest: '118 cm', shoulder: '49 cm', length: '115 cm' },
  { size: 'M', chest: '124 cm', shoulder: '51 cm', length: '118 cm' },
  { size: 'L', chest: '130 cm', shoulder: '53 cm', length: '120 cm' },
  { size: 'XL', chest: '136 cm', shoulder: '55 cm', length: '122 cm' },
];

const TROUSERS_CHART: SizeMeasurement[] = [
  { size: '28', chest: '74 cm Waist', shoulder: '33 cm Rise', length: '103 cm Outseam' },
  { size: '30', chest: '79 cm Waist', shoulder: '34 cm Rise', length: '105 cm Outseam' },
  { size: '32', chest: '84 cm Waist', shoulder: '35 cm Rise', length: '107 cm Outseam' },
  { size: '34', chest: '89 cm Waist', shoulder: '36 cm Rise', length: '108 cm Outseam' },
  { size: '36', chest: '94 cm Waist', shoulder: '37 cm Rise', length: '109 cm Outseam' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'kara-w01-wool-overcoat',
    sku: 'KW-101',
    name: 'Double-Breasted Virgin Wool Overcoat',
    category: 'Outerwear',
    fabricSummary: '680 gsm Italian Virgin Wool · Horn Buttons',
    thermalRating: '-10°C to +8°C',
    price: 6800,
    statusText: 'Limited Run',
    image: '/src/assets/images/hero_winter_wool_overcoat_1796661388669.jpg',
    alt: 'Double-breasted charcoal virgin wool overcoat layered over cream knitwear in winter light',
    description:
      'Cut with generous drop shoulders for effortless layering over winter knitwear. Tailored from dense 680 gsm brushed virgin wool with a breathable cupro lining and deep welt hand-warmer pockets.',
    origin: 'Dhaka Tailoring Studio · Imported Cloth',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sizeChart: OVERCOAT_CHART,
    variants: [
      { id: 'charcoal-melange', label: 'Charcoal Melange', swatchHex: '#2E3034' },
      { id: 'midnight-navy', label: 'Midnight Navy', swatchHex: '#1D293D' },
    ],
    specs: [
      { label: 'Shell Fabric', value: '100% Virgin Wool (680 gsm)' },
      { label: 'Lining', value: '100% Breathable Cupro twill' },
      { label: 'Closure', value: '6-button double-breasted natural horn' },
      { label: 'Care', value: 'Dry clean recommended' },
    ],
  },
  {
    id: 'kara-w02-down-puffer',
    sku: 'KW-108',
    name: 'Storm-Collar 800-Fill Down Puffer',
    category: 'Outerwear',
    fabricSummary: 'Water-Repellent Ripstop · 800-Fill Down',
    thermalRating: '-20°C to +4°C',
    price: 5900,
    statusText: 'In Stock',
    image: '/src/assets/images/product_down_puffer_jacket_1796661389726.jpg',
    alt: 'Matte obsidian technical 800-fill winter down puffer jacket with high storm collar',
    description:
      'Engineered for chilly northern highways and foggy Dhaka mornings with RDS-certified 800-fill down, waterproof chest zips, internal storm cuffs, and a matte DWR-coated shell.',
    origin: 'KĀRA Outerwear Division, Dhaka',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sizeChart: STANDARD_TOPS_CHART,
    variants: [
      { id: 'obsidian', label: 'Matte Obsidian', swatchHex: '#18191B' },
      { id: 'steel-slate', label: 'Steel Slate', swatchHex: '#464C54' },
    ],
    specs: [
      { label: 'Insulation', value: '90/10 RDS-Certified 800-Fill Down' },
      { label: 'Shell', value: 'Matte nylon ripstop (water-repellent DWR)' },
      { label: 'Hardware', value: 'YKK two-way storm front zipper' },
      { label: 'Pockets', value: '2 fleece-lined hand pockets, 2 chest zips, 1 interior zip' },
    ],
  },
  {
    id: 'kara-w03-merino-turtleneck',
    sku: 'KW-204',
    name: 'Heavyweight Ribbed Merino Turtleneck',
    category: 'Knitwear',
    fabricSummary: '5-Gauge Extra-Fine Merino · 100% Wool',
    thermalRating: '-5°C to +14°C',
    price: 2650,
    statusText: 'In Stock',
    image: '/src/assets/images/product_merino_turtleneck_1796661388699.jpg',
    alt: 'Heavyweight ribbed merino wool turtleneck sweater in heather stone grey',
    description:
      'Knitted on a 5-gauge flat-bed machine from itch-free extra-fine merino wool. Features a structured fold-over roll neck and raglan sleeves that keep their shape all winter.',
    origin: 'Gazipur Knitwear Atelier, Bangladesh',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sizeChart: STANDARD_TOPS_CHART,
    variants: [
      { id: 'heather-stone', label: 'Heather Stone Grey', swatchHex: '#A7A9AC' },
      { id: 'winter-oat', label: 'Winter Oat Cream', swatchHex: '#E5E1D8' },
    ],
    specs: [
      { label: 'Yarn', value: '100% Extra-Fine Merino Wool (19.5 micron)' },
      { label: 'Weight', value: '620 g (size M), dense 2x2 fisherman rib' },
      { label: 'Collar', value: 'Double-layer structured roll turtleneck' },
      { label: 'Care', value: 'Cold wool hand wash, dry flat' },
    ],
  },
  {
    id: 'kara-w04-cashmere-cardigan',
    sku: 'KW-215',
    name: 'Brushed Alpaca & Cashmere Cardigan',
    category: 'Knitwear',
    fabricSummary: '70% Baby Alpaca · 30% Cashmere',
    thermalRating: '0°C to +16°C',
    price: 3450,
    statusText: 'In Stock',
    image: '/src/assets/images/product_cashmere_cardigan_1796661390667.jpg',
    alt: 'Brushed deep slate blue-grey alpaca and cashmere button-up cardigan with horn buttons',
    description:
      'Lofty brushed knit blending soft alpaca with fine cashmere for warmth without heavy bulk. Finished with smoked dark horn buttons for crisp indoor and evening layering.',
    origin: 'KĀRA Knitwear Workshop, Dhaka',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sizeChart: STANDARD_TOPS_CHART,
    variants: [
      { id: 'nordic-slate', label: 'Nordic Slate Blue', swatchHex: '#4E5B6B' },
      { id: 'deep-charcoal', label: 'Deep Charcoal', swatchHex: '#2C2E33' },
    ],
    specs: [
      { label: 'Composition', value: '70% Baby Alpaca, 30% Cashmere' },
      { label: 'Gauge', value: '7-gauge brushed lofty knit' },
      { label: 'Buttons', value: 'Genuine dark horn' },
      { label: 'Care', value: 'Cold hand wash or gentle dry clean' },
    ],
  },
  {
    id: 'kara-w05-flannel-trousers',
    sku: 'KW-302',
    name: 'Wide-Leg Pleated Wool Flannel Trousers',
    category: 'Trousers',
    fabricSummary: '410 gsm Brushed Wool Flannel · Half-Lined',
    thermalRating: '-5°C to +15°C',
    price: 2950,
    statusText: 'In Stock',
    image: '/src/assets/images/product_pleated_wool_trousers_1796661390766.jpg',
    alt: 'Tailored wide-leg double-pleated charcoal wool flannel winter trousers',
    description:
      'Double front pleats and a relaxed tailored drape crafted from warm 410 gsm brushed wool flannel. Half-lined to the knee in smooth viscose for effortless winter movement.',
    origin: 'Banani Tailoring Unit, Dhaka',
    sizes: ['28', '30', '32', '34', '36'],
    sizeChart: TROUSERS_CHART,
    variants: [
      { id: 'slate-flannel', label: 'Charcoal Flannel', swatchHex: '#373A3F' },
      { id: 'navy-flannel', label: 'Deep Navy Flannel', swatchHex: '#1F2A3C' },
    ],
    specs: [
      { label: 'Fabric', value: '100% Carded Wool Flannel (410 gsm)' },
      { label: 'Lining', value: 'Knee-length smooth cupro front lining' },
      { label: 'Hem', value: '4 cm turn-up architectural cuff' },
      { label: 'Care', value: 'Steam refresh or dry clean' },
    ],
  },
  {
    id: 'kara-w06-scarf-beanie',
    sku: 'KW-409',
    name: 'Cashmere Scarf & Merino Beanie Set',
    category: 'Accessories',
    fabricSummary: '100% Brushed Cashmere · Ribbed Merino',
    thermalRating: '-15°C to +10°C',
    price: 1850,
    statusText: 'Limited Run',
    image: '/src/assets/images/product_winter_scarf_beanie_1796661391103.jpg',
    alt: 'Deep midnight navy brushed cashmere fringed scarf and ribbed merino wool knit beanie',
    description:
      'Two cold-weather essentials paired together: a generous 195 cm brushed cashmere fringed scarf alongside a double-cuffed ribbed merino watchman beanie.',
    origin: 'KĀRA Winter Accessories, Dhaka',
    sizes: ['One Size'],
    variants: [
      { id: 'midnight-navy', label: 'Midnight Navy / Heather', swatchHex: '#1E2C47' },
      { id: 'graphite-black', label: 'Graphite / Obsidian', swatchHex: '#252629' },
    ],
    specs: [
      { label: 'Scarf', value: '100% Brushed Cashmere, 195 × 38 cm' },
      { label: 'Beanie', value: '100% Extra-Fine Ribbed Merino Wool' },
      { label: 'Packaging', value: 'Recycled cotton dust bag included' },
      { label: 'Care', value: 'Cold hand wash separately' },
    ],
  },
];

export const SAMPLE_ORDERS: OrderRecord[] = [
  {
    id: 'KR-2604',
    createdAt: 'December 6, 2026',
    status: 'In Transit',
    paymentMethod: 'cod',
    customer: {
      fullName: 'Farhan Ahmed',
      phone: '+880 1711-004829',
      email: 'farhan.ahmed@example.com',
      address: 'House 24, Road 11, Banani',
      city: 'Dhaka',
      postalCode: '1213',
      notes: 'Deliver after 4 PM.',
    },
    items: [
      {
        productId: 'kara-w03-merino-turtleneck',
        variantId: 'heather-stone',
        variantLabel: 'Heather Stone Grey',
        size: 'M',
        name: 'Heavyweight Ribbed Merino Turtleneck',
        sku: 'KW-204',
        price: 2650,
        image: '/src/assets/images/product_merino_turtleneck_1796661388699.jpg',
        quantity: 1,
      },
    ],
    subtotal: 2650,
    shipping: 120,
    total: 2770,
  },
];

export const ATELIER_METRICS = [
  { value: '680 gsm', label: 'Peak virgin wool density on Winter ’26 overcoats' },
  { value: '64 Districts', label: 'Nationwide courier & Cash on Delivery coverage' },
  { value: '14 Days', label: 'Complimentary doorstep size exchange window' },
];

export const CLIENT_TESTIMONIALS = [
  {
    quote:
      'Before finding KĀRA’s Winter ’26 knitwear, most sweaters pilled after three wears and lost collar tension. My 5-gauge Merino Turtleneck kept its structured roll neck all season and layers cleanly under blazers in Dhaka.',
    name: 'Samira Karim',
    role: 'Creative Director',
    organization: 'Dhaka Editorial Press',
  },
  {
    quote:
      'I needed a single jacket for early morning highway commutes to Sylhet that wouldn’t feel bulky indoors. The 800-Fill Storm Puffer blocks wind completely, arrived in 48 hours via Cash on Delivery, and exchanged cleanly from L to M.',
    name: 'Tanvir Rahman',
    role: 'Principal Architect',
    organization: 'Studio Baridhara, Dhaka',
  },
];

export const DEMO_PROFILE: UserProfile = {
  fullName: 'Farhan Ahmed',
  initials: 'FA',
  memberSince: 'November 2025',
  tier: 'Atelier Member',
  phone: '+880 1711-004829',
  email: 'farhan.ahmed@example.com',
  address: 'House 24, Road 11, Banani',
  city: 'Dhaka',
  postalCode: '1213',
  preferredPayment: 'cod',
  fitPreferences: {
    outerwearSize: 'M',
    knitwearSize: 'M',
    trouserSize: '32',
    chestCm: '102 cm',
    shoulderCm: '47 cm',
    heightCm: '176 cm',
  },
};

