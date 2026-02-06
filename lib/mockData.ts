// File: lib/mockData.ts

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  category: string;
  description: string;
  features: string[];
  howToUse: string[];
  inStock: boolean;
  badge?: "Best Seller" | "New";
  sku?: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  helpful: number;
  photos?: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Autosol Metal Polish - 75ml Tube",
    slug: "autosol-metal-polish-75ml",
    price: 12.99,
    image: "https://picsum.photos/seed/autosol-1/600/600",
    images: [
      "https://picsum.photos/seed/autosol-1/600/600",
      "https://picsum.photos/seed/autosol-1a/600/600",
      "https://picsum.photos/seed/autosol-1b/600/600",
    ],
    rating: 4.8,
    reviewCount: 237,
    category: "Metal Polish",
    description:
      "The world's #1 selling metal polish paste. German-engineered formula removes oxidation, tarnish, and surface rust from all metals including chrome, aluminum, brass, copper, and stainless steel.",
    features: [
      "Works on all metal surfaces",
      "Removes oxidation, tarnish, and rust",
      "Creates long-lasting protective shine",
      "Easy to apply and buff",
      "Made in Germany since 1929",
    ],
    howToUse: [
      "Apply small amount to soft cloth",
      "Rub onto metal surface in circular motion",
      "Let dry to haze (1-2 minutes)",
      "Buff to brilliant shine with clean cloth",
      "For best results, repeat process if needed",
    ],
    inStock: true,
    badge: "Best Seller",
    sku: "ASL-MP-75",
  },
  {
    id: "2",
    name: "Autosol Metal Polish Paste - 1200ml",
    slug: "autosol-metal-polish-paste-1200ml",
    price: 39.99,
    image: "https://picsum.photos/seed/autosol-2/600/600",
    images: ["https://picsum.photos/seed/autosol-2/600/600"],
    rating: 4.7,
    reviewCount: 89,
    category: "Metal Polish",
    description:
      "Professional-size metal polish paste for heavy use. The same legendary formula in a large tub for workshops and enthusiasts.",
    features: [
      "Same formula as 75ml tube",
      "Economical for frequent use",
      "Ideal for workshops",
      "Made in Germany since 1929",
    ],
    howToUse: [
      "Scoop small amount with applicator",
      "Apply to metal surface",
      "Buff to shine when dry",
    ],
    inStock: true,
    sku: "ASL-MP-1200",
  },
  {
    id: "3",
    name: "Autosol Chrome Polish - 400ml",
    slug: "autosol-chrome-polish-400ml",
    price: 18.99,
    image: "https://picsum.photos/seed/autosol-3/600/600",
    images: ["https://picsum.photos/seed/autosol-3/600/600"],
    rating: 4.7,
    reviewCount: 142,
    category: "Chrome Polish",
    description:
      "Premium chrome polish specially formulated for automotive and motorcycle chrome surfaces. Provides mirror-like shine and long-lasting protection.",
    features: [
      "Specifically designed for chrome",
      "Mirror-finish shine",
      "Protective coating prevents tarnishing",
      "Safe for all chrome plated surfaces",
    ],
    howToUse: [
      "Clean surface before application",
      "Apply thin layer with soft cloth",
      "Work in small sections",
      "Buff to shine when dry",
    ],
    inStock: true,
    sku: "ASL-CP-400",
  },
  {
    id: "4",
    name: "Autosol Aluminum Polish - 250ml",
    slug: "autosol-aluminum-polish-250ml",
    price: 15.99,
    image: "https://picsum.photos/seed/autosol-4/600/600",
    images: ["https://picsum.photos/seed/autosol-4/600/600"],
    rating: 4.9,
    reviewCount: 89,
    category: "Aluminum Polish",
    description:
      "Heavy-duty aluminum polish designed to restore and maintain aluminum surfaces. Perfect for wheels, trim, and engine parts.",
    features: [
      "Removes heavy oxidation",
      "Restores original luster",
      "Safe for raw and anodized aluminum",
      "Long-lasting protection",
    ],
    howToUse: [
      "Ensure surface is clean and dry",
      "Apply generous amount to cloth",
      "Work polish into aluminum",
      "Buff to desired shine",
    ],
    inStock: true,
    badge: "New",
    sku: "ASL-AP-250",
  },
  {
    id: "5",
    name: "Autosol Brass Polish - 75ml",
    slug: "autosol-brass-polish-75ml",
    price: 14.99,
    image: "https://picsum.photos/seed/autosol-5/600/600",
    images: ["https://picsum.photos/seed/autosol-5/600/600"],
    rating: 4.8,
    reviewCount: 56,
    category: "Metal Polish",
    description:
      "Specially formulated for brass instruments, fixtures, and antiques. Restores shine without damaging delicate surfaces.",
    features: [
      "Safe for lacquered and raw brass",
      "Antique-safe formula",
      "Removes tarnish quickly",
      "German quality since 1929",
    ],
    howToUse: [
      "Apply to soft cloth",
      "Polish in circular motions",
      "Buff with clean dry cloth",
    ],
    inStock: true,
    sku: "ASL-BP-75",
  },
  {
    id: "6",
    name: "Autosol Copper Cleaner - 75ml",
    slug: "autosol-copper-cleaner-75ml",
    price: 13.99,
    image: "https://picsum.photos/seed/autosol-6/600/600",
    images: ["https://picsum.photos/seed/autosol-6/600/600"],
    rating: 4.6,
    reviewCount: 43,
    category: "Metal Polish",
    description:
      "Professional copper cleaner that removes oxidation and restores the natural warmth of copper surfaces.",
    features: [
      "Removes verdigris and tarnish",
      "Restores copper patina",
      "Safe for cookware",
      "Easy application",
    ],
    howToUse: [
      "Clean surface first",
      "Apply with cloth",
      "Buff to shine",
    ],
    inStock: true,
    sku: "ASL-CC-75",
  },
  {
    id: "7",
    name: "Autosol Scratch Remover - 75ml",
    slug: "autosol-scratch-remover-75ml",
    price: 16.99,
    image: "https://picsum.photos/seed/autosol-7/600/600",
    images: ["https://picsum.photos/seed/autosol-7/600/600"],
    rating: 4.5,
    reviewCount: 78,
    category: "Paint Care",
    description:
      "Fine abrasive formula designed to remove light scratches and swirl marks from clear coat and painted surfaces.",
    features: [
      "Removes light scratches",
      "Safe for clear coat",
      "Restores gloss",
      "Professional results",
    ],
    howToUse: [
      "Apply to foam applicator",
      "Work in small sections",
      "Buff with microfiber",
    ],
    inStock: true,
    sku: "ASL-SR-75",
  },
  {
    id: "8",
    name: "Autosol Leather Cleaner - 250ml",
    slug: "autosol-leather-cleaner-250ml",
    price: 19.99,
    image: "https://picsum.photos/seed/autosol-8/600/600",
    images: ["https://picsum.photos/seed/autosol-8/600/600"],
    rating: 4.7,
    reviewCount: 34,
    category: "Paint Care",
    description:
      "Gentle yet effective leather cleaner that cleans and conditions automotive and furniture leather.",
    features: [
      "pH-neutral formula",
      "Conditions while cleaning",
      "Safe for all leather types",
      "Pleasant scent",
    ],
    howToUse: [
      "Apply to soft cloth",
      "Wipe leather surfaces",
      "Allow to dry",
    ],
    inStock: true,
    sku: "ASL-LC-250",
  },
  {
    id: "9",
    name: "Autosol Glass Cleaner - 500ml",
    slug: "autosol-glass-cleaner-500ml",
    price: 11.99,
    image: "https://picsum.photos/seed/autosol-9/600/600",
    images: ["https://picsum.photos/seed/autosol-9/600/600"],
    rating: 4.6,
    reviewCount: 92,
    category: "Paint Care",
    description:
      "Streak-free glass cleaner for windshields, mirrors, and windows. Ammonia-free formula safe for tinted glass.",
    features: [
      "Streak-free finish",
      "Ammonia-free",
      "Safe for tinted glass",
      "Fast drying",
    ],
    howToUse: [
      "Spray on surface",
      "Wipe with clean cloth",
      "Buff to clarity",
    ],
    inStock: true,
    sku: "ASL-GC-500",
  },
  {
    id: "10",
    name: "Autosol Wheel Cleaner - 500ml",
    slug: "autosol-wheel-cleaner-500ml",
    price: 14.99,
    image: "https://picsum.photos/seed/autosol-10/600/600",
    images: ["https://picsum.photos/seed/autosol-10/600/600"],
    rating: 4.8,
    reviewCount: 124,
    category: "Paint Care",
    description:
      "Powerful wheel cleaner that removes brake dust, road grime, and contaminants from alloy and painted wheels.",
    features: [
      "Removes brake dust",
      "Safe for all wheel types",
      "pH-balanced formula",
      "No acid content",
    ],
    howToUse: [
      "Spray on cool, dry wheels",
      "Allow to dwell",
      "Rinse thoroughly",
    ],
    inStock: true,
    sku: "ASL-WC-500",
  },
  {
    id: "11",
    name: "Autosol Polish & Wax - 250ml",
    slug: "autosol-polish-wax-250ml",
    price: 17.99,
    image: "https://picsum.photos/seed/autosol-11/600/600",
    images: ["https://picsum.photos/seed/autosol-11/600/600"],
    rating: 4.7,
    reviewCount: 67,
    category: "Paint Care",
    description:
      "All-in-one polish and wax that cleans, polishes, and protects in one step. Ideal for regular maintenance.",
    features: [
      "Clean, polish, protect",
      "One-step application",
      "Long-lasting protection",
      "Enhances color depth",
    ],
    howToUse: [
      "Apply to applicator",
      "Work one panel at a time",
      "Buff to shine",
    ],
    inStock: true,
    sku: "ASL-PW-250",
  },
  {
    id: "12",
    name: "Autosol Marine Chrome Cleaner - 400ml",
    slug: "autosol-marine-chrome-cleaner-400ml",
    price: 21.99,
    image: "https://picsum.photos/seed/autosol-12/600/600",
    images: ["https://picsum.photos/seed/autosol-12/600/600"],
    rating: 4.9,
    reviewCount: 41,
    category: "Chrome Polish",
    description:
      "Marine-grade chrome cleaner formulated to resist salt water and harsh marine environments. Perfect for boats and coastal vehicles.",
    features: [
      "Salt-resistant formula",
      "Marine environment tested",
      "Prevents corrosion",
      "Long-lasting shine",
    ],
    howToUse: [
      "Rinse salt from surface",
      "Apply with soft cloth",
      "Buff to mirror finish",
    ],
    inStock: true,
    sku: "ASL-MC-400",
  },
];

export const reviews: Review[] = [
  {
    id: "1",
    productId: "1",
    author: "John M.",
    rating: 5,
    title: "Best metal polish I've ever used",
    comment:
      "I've tried dozens of metal polishes over the years, and Autosol is hands down the best. It removed years of oxidation from my motorcycle chrome in minutes. The shine is incredible and lasts for months. Worth every penny!",
    date: "2026-01-15",
    verified: true,
    helpful: 47,
  },
  {
    id: "2",
    productId: "1",
    author: "Sarah K.",
    rating: 5,
    title: "Works like magic on brass",
    comment:
      "Used this on my antique brass lamp that was completely tarnished. It looked brand new after just one application. Amazing product!",
    date: "2026-01-10",
    verified: true,
    helpful: 32,
  },
  {
    id: "3",
    productId: "1",
    author: "Mike R.",
    rating: 4,
    title: "Great product, small tube",
    comment:
      "The polish works excellently, but the 75ml tube is quite small. I went through it pretty quickly working on my car. I'll buy the larger size next time.",
    date: "2026-01-05",
    verified: true,
    helpful: 18,
  },
  {
    id: "4",
    productId: "1",
    author: "David L.",
    rating: 5,
    title: "German engineering at its best",
    comment:
      "You can tell the quality is there. My exhaust tips have never looked better. Easy to use and the results speak for themselves.",
    date: "2026-01-02",
    verified: true,
    helpful: 29,
  },
  {
    id: "5",
    productId: "2",
    author: "Tom B.",
    rating: 5,
    title: "Perfect for my detailing business",
    comment:
      "The 1200ml tub is perfect for professional use. Same great results as the tube but much more economical. My customers are always impressed.",
    date: "2026-01-12",
    verified: true,
    helpful: 15,
  },
  {
    id: "6",
    productId: "3",
    author: "Lisa P.",
    rating: 5,
    title: "Chrome has never looked better",
    comment:
      "Used on my classic car's bumpers. Mirror finish that lasts. No comparison to the stuff at the auto parts store.",
    date: "2026-01-08",
    verified: true,
    helpful: 22,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getReviewsForProduct(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.badge === "Best Seller" || p.rating >= 4.8).slice(0, 6);
}

export function getRelatedProducts(currentId: string, limit = 4): Product[] {
  return products.filter((p) => p.id !== currentId).slice(0, limit);
}
