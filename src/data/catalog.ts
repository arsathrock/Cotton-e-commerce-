export type ProductCategory = 'Cotton Waste' | 'Yarn Waste' | 'Rags' | 'Fabrics';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  availability: 'In Stock' | 'Bulk Available' | 'Low Stock';
  pricePerKg: number;
  packingPerKg: number;
  gstPercent: number;
  moqKg: number;
  image: string;
  imageAlt: string;
  shortNote: string;
  highlights: string[];
  description: string;
  packing: string;
  dispatch: string;
}

export interface FeaturedCategory {
  id: string;
  title: string;
  availability: 'In Stock' | 'Bulk Available' | 'Low Stock';
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: ProductCategory | 'Warehouse';
}

export const PACKING_CHARGE_PER_KG = 3;
export const GST_PERCENT = 5;

export function getLandedPerKg(
  pricePerKg: number,
  packingPerKg = PACKING_CHARGE_PER_KG,
  gstPercent = GST_PERCENT
): number {
  return (pricePerKg + packingPerKg) * (1 + gstPercent / 100);
}

export const COMPANY_INFO = {
  name: 'Aiysha Group',
  tagline: 'Suppliers of High-Quality Cotton Waste & Yarn Waste.',
  subtitle: 'Delivering reliable industrial textile solutions with precision and efficiency.',
  motto: 'Quality Fabrics, Trusted By All',
  partnerLine: 'Your Trusted Partner in Quality Textile Solutions',
  values: 'Clean. Reliable. Sustainable.',
  gst: '33AWVPY8804F1ZU',
  phonePrimaryDisplay: '+91 98848 51447',
  phonePrimaryHref: 'tel:+919884851447',
  phoneSecondaryDisplay: '+91 98848 33448',
  phoneSecondaryHref: 'tel:+919884833448',
  whatsappNumber: '919884851447',
  email: 'aiyshagroup@gmail.com',
  addressLine1: 'No. 91/197, Adham Sahib Street',
  addressLine2: 'Royapuram, Chennai - 600013, Tamil Nadu',
  fullAddress: 'No. 91/197, Adham Sahib Street, Royapuram, Chennai - 600013, Tamil Nadu, India',
  coordinates: {
    lat: 13.1137,
    lng: 80.2954,
  },
  hours: 'Mon – Sat, 9:00 AM – 7:00 PM IST',
  copyrightYear: 2026,
};

export const WE_DEAL_IN = [
  'Cotton Waste (White & Color)',
  'Wiping Cloth',
  'Industrial Cleaning Rags',
  'Recycled Textile Materials',
  'Bulk Supply for All Industries',
];

export const FEATURED_CATEGORIES: FeaturedCategory[] = [
  {
    id: 'cat-premium-cotton',
    title: 'Premium Cotton Waste',
    availability: 'In Stock',
    description: 'High-grade, clean cotton waste suitable for specialized industrial recycling.',
  },
  {
    id: 'cat-mixed-yarn',
    title: 'Mixed Yarn Waste',
    availability: 'Bulk Available',
    description: 'Assorted yarn fibers collected from manufacturing processes, ideal for varied applications.',
  },
  {
    id: 'cat-hard-cotton',
    title: 'Hard Cotton Waste',
    availability: 'In Stock',
    description: 'Durable, compressed cotton fibers processed for heavy-duty industrial usage.',
  },
  {
    id: 'cat-hosiery-clips',
    title: 'Hosiery Cotton Clips',
    availability: 'Low Stock',
    description: 'Soft, cut remnants from hosiery manufacturing, sorted for consistency.',
  },
];

export const PRODUCT_CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Cotton Waste',
  'Yarn Waste',
  'Rags',
  'Fabrics',
];

export const PRODUCTS: Product[] = [
  {
    id: 'white-yarn-waste',
    name: 'White Yarn Waste',
    category: 'Yarn Waste',
    availability: 'In Stock',
    pricePerKg: 68,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/white-yarn-waste.jpg',
    imageAlt: 'Pure white cotton yarn waste threads',
    shortNote: 'Pure white thread / yarn waste, clean and sorted.',
    highlights: ['Pure White Thread / Yarn Waste', 'Clean & Sorted', 'Minimum Order 50 KG'],
    description:
      'Pure white cotton thread and yarn waste sourced from spinning and knitting units. Carefully sorted to keep material dry, clean, and uniform for industrial wiping, cleaning, and recycling.',
    packing: '₹3 / KG packing charges (Compressed Bales / PP Bags)',
    dispatch: 'Ready Stock · Royapuram, Chennai Dispatch',
  },
  {
    id: 'white-cotton-waste',
    name: 'White Cotton Waste',
    category: 'Cotton Waste',
    availability: 'In Stock',
    pricePerKg: 200,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/white-cotton-waste.jpg',
    imageAlt: 'Pure white cotton waste',
    shortNote: 'Pure white cotton waste, clean and sorted.',
    highlights: ['Pure White Cotton Waste', 'Clean & Sorted', 'Minimum Order 50 KG'],
    description:
      'Top-grade pure white cotton waste selected for specialized industrial cleaning, precision wiping, and high-purity textile recycling applications.',
    packing: '₹3 / KG packing charges (Moisture-Safe Bales)',
    dispatch: 'Ready Stock · Pan India Delivery',
  },
  {
    id: 'color-cotton-waste',
    name: 'Color Cotton Waste',
    category: 'Cotton Waste',
    availability: 'In Stock',
    pricePerKg: 118,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/color-cotton-waste.jpg',
    imageAlt: 'Mixed color cotton waste',
    shortNote: 'Mixed color cotton waste, clean and sorted.',
    highlights: ['Mixed Color Cotton Waste', 'Clean & Sorted', 'Minimum Order 50 KG'],
    description:
      'Clean, sorted mixed color cotton waste ideal for heavy-duty factory wiping, workshops, printing presses, and industrial recycling operations.',
    packing: '₹3 / KG packing charges (Compressed Bales)',
    dispatch: 'Ready Stock · Pan India Delivery',
  },
  {
    id: 'raw-white-cotton-waste',
    name: 'Raw White Cotton Waste (2nd Quality)',
    category: 'Cotton Waste',
    availability: 'Bulk Available',
    pricePerKg: 65,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/raw-white-cotton-waste.jpg',
    imageAlt: 'Raw white cotton waste second quality fiber',
    shortNote: 'Second quality pure white cotton fiber, clean and sorted.',
    highlights: ['Second Quality Pure White Cotton Fiber', 'Clean & Sorted', 'Minimum Order 50 KG'],
    description:
      'Cost-effective second quality raw white cotton fiber waste for bulk industrial cleaning, stuffing, and recycling requirements.',
    packing: '₹3 / KG packing charges (Compressed Bales)',
    dispatch: 'Bulk Stock Ready · Fast Dispatch',
  },
  {
    id: 'blue-cotton-thread-waste',
    name: 'Blue Cotton Thread Waste',
    category: 'Yarn Waste',
    availability: 'Bulk Available',
    pricePerKg: 35,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/blue-cotton-thread-waste.jpg',
    imageAlt: 'Blue cotton thread waste',
    shortNote: 'Color cotton thread waste, clean and sorted.',
    highlights: ['Color Cotton Thread Waste', 'Clean & Sorted', 'Minimum Order 50 KG'],
    description:
      'Economical blue and dark-toned cotton thread waste suitable for workshops, foundries, shipyards, and machinery maintenance cleaning.',
    packing: '₹3 / KG packing charges (PP Bags / Bales)',
    dispatch: 'Bulk Loads Available · Pan India Delivery',
  },
  {
    id: 'white-cotton-rags',
    name: 'White Cotton Rags',
    category: 'Rags',
    availability: 'In Stock',
    pricePerKg: 117,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/white-cotton-rags.jpg',
    imageAlt: 'Pure white cotton wiping rags',
    shortNote: 'Pure white cotton rags, clean and sorted.',
    highlights: ['Pure White Cotton Rags', 'Clean & Sorted', 'Minimum Order 50 KG'],
    description:
      'Absorbent pure white cotton wiping rags suitable for automotive paint shops, engineering units, chemical labs, and precision surface cleaning.',
    packing: '₹3 / KG packing charges (Strapped Bundles)',
    dispatch: 'Ready Stock · Fast Dispatch',
  },
  {
    id: 'off-white-cotton-rags',
    name: 'Off White Cotton Rags',
    category: 'Rags',
    availability: 'In Stock',
    pricePerKg: 100,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/off-white-cotton-rags.jpg',
    imageAlt: 'Off white cotton wiping rags',
    shortNote: 'Pure off white cotton rags, clean and sorted.',
    highlights: ['Pure Off White Cotton Rags', 'Clean & Sorted', 'Minimum Order 50 KG'],
    description:
      'Soft, durable off-white cotton fabric rags ideal for industrial oil absorption, polishing, and daily maintenance wiping.',
    packing: '₹3 / KG packing charges (Strapped Bundles)',
    dispatch: 'Ready Stock · Pan India Delivery',
  },
  {
    id: 'gray-cotton-rags',
    name: 'Gray Cotton Rags',
    category: 'Rags',
    availability: 'In Stock',
    pricePerKg: 85,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/gray-cotton-rags.jpg',
    imageAlt: 'Gray cotton wiping fabric rags',
    shortNote: 'Gray cotton fabric, clean and sorted.',
    highlights: ['Gray Cotton Fabric', 'Clean & Sorted', 'Minimum Order 50 KG'],
    description:
      'Clean gray cotton wiping fabric sorted to uniform usable pieces for general industrial, manufacturing, and workshop cleaning.',
    packing: '₹3 / KG packing charges (Strapped Bundles)',
    dispatch: 'Ready Stock · Fast Dispatch',
  },
  {
    id: 'premium-garment-waste-rags',
    name: 'Premium Garment Waste Rags',
    category: 'Rags',
    availability: 'In Stock',
    pricePerKg: 55,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/premium-garment-waste-rags.jpg',
    imageAlt: 'Mixed cotton and poly-mix garment waste rags bundle',
    shortNote: 'Mixed cotton and poly-mix, sorted and clean.',
    highlights: ['Mixed Cotton & Poly-Mix', 'Sorted & Clean', 'Minimum Order 50 KG'],
    description:
      'Balanced mixed bundle of clean cotton and poly-mix garment waste rags suited for workshops, printing units, and general industrial wiping.',
    packing: '₹3 / KG packing charges (Compressed Bundles)',
    dispatch: 'Ready Stock · Pan India Delivery',
  },
  {
    id: 'color-cotton-rags',
    name: 'Color Cotton Rags',
    category: 'Rags',
    availability: 'In Stock',
    pricePerKg: 53,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/color-cotton-rags.jpg',
    imageAlt: 'Compressed bales of color cotton rags',
    shortNote: 'Color cotton fabric, clean and sorted.',
    highlights: ['Color Cotton Fabric', 'Clean & Sorted', 'Minimum Order 50 KG'],
    description:
      'Tightly strapped bales of sorted color cotton rags for high-volume industrial wiping, garages, marine, and heavy engineering needs.',
    packing: '₹3 / KG packing charges (Compressed Bales)',
    dispatch: 'Bulk Stock Ready · Fast Dispatch',
  },
  {
    id: '100-gada-fabric',
    name: '100% Gada Fabric',
    category: 'Fabrics',
    availability: 'Bulk Available',
    pricePerKg: 60,
    packingPerKg: PACKING_CHARGE_PER_KG,
    gstPercent: GST_PERCENT,
    moqKg: 50,
    image: '/assets/products/100-gada-fabric.jpg',
    imageAlt: 'Compressed bales of 100% unbleached Gada cotton fabric',
    shortNote: '100% gada fabric, clean and sorted.',
    highlights: ['100% Gada Fabric', 'Clean & Sorted', 'Minimum Order 50 KG'],
    description:
      'Compressed bales of 100% unbleached Gada cotton fabric ready for bulk industrial packaging, lining, wiping, and textile conversion.',
    packing: '₹3 / KG packing charges (Strapped Bales)',
    dispatch: 'Bulk Stock Ready · Pan India Delivery',
  },
];

export const GALLERY_IMAGES: GalleryItem[] = [
  ...PRODUCTS.map((p) => ({
    id: `gal-${p.id}`,
    src: p.image,
    alt: p.imageAlt,
    category: p.category,
  })),
  {
    id: 'gal-warehouse',
    src: '/src/assets/images/gallery_warehouse_bales_1798463105911.jpg',
    alt: 'Compressed cotton waste bales stocked neatly in rows',
    category: 'Warehouse',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'High-Quality Sourcing',
    description: 'Direct procurement from trusted mills and garment units across Tamil Nadu.',
  },
  {
    title: 'Reliable Logistics',
    description: 'Coordinated dispatch from Royapuram, Chennai with Pan India transport support.',
  },
  {
    title: 'Bulk Processing Capacity',
    description: 'Consistent sorting, grading, and compressed bale packing for B2B demand.',
  },
  {
    title: 'GST Billing & Fair Rates',
    description: 'Transparent per-KG pricing with ₹3/KG packing and proper 5% GST invoicing.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number, decimals = 0): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}
