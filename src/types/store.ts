export type ProductCategory = 'Outerwear' | 'Knitwear' | 'Trousers' | 'Accessories';

export type FilterCategory = 'All' | ProductCategory;

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface ProductVariant {
  id: string;
  label: string;
  swatchHex: string;
}

export interface SizeMeasurement {
  size: string;
  chest: string;
  shoulder: string;
  length: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  fabricSummary: string;
  thermalRating: string;
  price: number;
  statusText: 'In Stock' | 'Limited Run' | 'Low Stock';
  image: string;
  alt: string;
  description: string;
  origin: string;
  sizes: string[];
  sizeChart?: SizeMeasurement[];
  variants: ProductVariant[];
  specs: Array<{ label: string; value: string }>;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  size: string;
  name: string;
  sku: string;
  price: number;
  image: string;
  quantity: number;
}

export type PaymentMethod = 'cod' | 'card';

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: 'Confirmed — Preparing Shipment' | 'In Transit' | 'Delivered';
  paymentMethod: PaymentMethod;
  customer: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    notes?: string;
  };
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export interface UserProfile {
  fullName: string;
  initials: string;
  memberSince: string;
  tier: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  preferredPayment: PaymentMethod;
  fitPreferences: {
    outerwearSize: string;
    knitwearSize: string;
    trouserSize: string;
    chestCm: string;
    shoulderCm: string;
    heightCm: string;
  };
}
