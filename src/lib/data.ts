export type Badge = "New Arrival" | "Best Seller";

export interface Product {
  slug: string;
  name: string;
  label: string; // Pakistani label shown in search
  line: string; // short line shown on cards
  subtitle: string; // shown on product page
  category: string;
  seasons: string[];
  tags: string[];
  price: number;
  badge: Badge;
  image: string;
  gallery: string[];
  details: { k: string; v: string }[];
  order: number; // higher = newer
  sales: number;
}

export const categories = [
  "Unstitched Suits",
  "Ready to Wear",
  "Luxury Pret",
  "Casual Wear",
  "Formal Wear",
  "Kurtis",
  "Dupattas",
  "Shawls",
  "Accessories",
] as const;

export const seasons = ["Summer", "Winter", "Spring", "Autumn", "Monsoon"] as const;

export const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "best", label: "Best Sellers" },
] as const;

export const brands = [
  "Khaadi",
  "Sapphire",
  "Gul Ahmed",
  "Maria B.",
  "Sana Safinaz",
  "Limelight",
  "Nishat Linen",
  "Alkaram Studio",
  "J.",
  "Bonanza Satrangi",
  "Ethnic",
  "Generation",
  "Beechtree",
  "Zellbury",
  "Outfitters",
  "Ideas by Gul Ahmed",
  "Cross Stitch",
  "Charizma",
  "So Kamal",
  "Saya",
  "Baroque",
  "Asim Jofa",
  "Afrozeh",
  "Elan",
  "Hussain Rehar",
  "Republic Womenswear",
  "Qalamkar",
  "Agha Noor",
  "Zaha",
  "Mushq",
];

export const popularSearches = [
  "Khaadi",
  "Maria.B.",
  "Sapphire",
  "Gul Ahmed",
  "Eid Collection",
  "Under AED 100",
  "Stitched Ready-to-Wear",
  "Unstitched Suits",
  "Luxury Pret",
];

export const collections = [
  { name: "Summer", img: 0, season: "Summer" },
  { name: "Winter", img: 1, season: "Winter" },
  { name: "Spring", img: 2, season: "Spring" },
  { name: "Autumn", img: 3, season: "Autumn" },
  { name: "Monsoon", img: 0, season: "Monsoon" },
  { name: "Eid Collection", img: 1, q: "Eid" },
  { name: "Ramadan Collection", img: 2, q: "Ramadan" },
  { name: "Wedding Collection", img: 3, q: "Wedding" },
  { name: "Festive Collection", img: 0, q: "Festive" },
  { name: "Formal Collection", img: 1, category: "Formal Wear" },
  { name: "Casual Collection", img: 2, category: "Casual Wear" },
  { name: "Lawn", img: 3, q: "Lawn" },
  { name: "Cotton", img: 0, q: "Cotton" },
  { name: "Linen", img: 1, q: "Linen" },
  { name: "Khaddar", img: 2, q: "Khaddar" },
  { name: "Velvet", img: 3, q: "Velvet" },
  { name: "Chiffon", img: 0, q: "Chiffon" },
  { name: "Silk", img: 1, q: "Silk" },
] as const;

export const collectionImages = [
  "/images/p-emerald-grace.jpg",
  "/images/p-royal-blue.jpg",
  "/images/p-rose-festive.jpg",
  "/images/p-noir-embroidery.jpg",
];

export const products: Product[] = [
  {
    slug: "emerald-grace",
    name: "Emerald Grace",
    label: "Khaadi",
    line: "2-Piece Suits",
    subtitle: "Printed Lawn & Cotton",
    category: "Ready to Wear",
    seasons: ["Summer", "Spring", "Monsoon"],
    tags: ["lawn", "cotton", "casual", "eid", "stitched", "unstitched", "under aed 100"],
    price: 75,
    badge: "New Arrival",
    image: "/images/p-emerald-grace.jpg",
    gallery: ["/images/p-emerald-grace.jpg"],
    details: [
      { k: "Fabric", v: "Soft printed lawn shirt with cotton trouser" },
      { k: "Detail", v: "Delicate floral print with embroidered neckline" },
      { k: "Fit", v: "Regular relaxed traditional fit" },
      { k: "Delivery", v: "1–2 Days across UAE (Free delivery on orders over AED 200)" },
    ],
    order: 4,
    sales: 60,
  },
  {
    slug: "royal-blue-elegance",
    name: "Royal Blue Elegance",
    label: "Maria.B.",
    line: "3-Piece Suits",
    subtitle: "Embroidered Chiffon & Raw Silk",
    category: "Formal Wear",
    seasons: ["Winter", "Autumn"],
    tags: ["chiffon", "silk", "formal", "wedding", "eid", "festive", "luxury pret", "stitched", "unstitched"],
    price: 125,
    badge: "New Arrival",
    image: "/images/p-royal-blue.jpg",
    gallery: ["/images/p-royal-blue.jpg", "/images/p-royal-blue-2.jpg", "/images/p-royal-blue-3.jpg"],
    details: [
      { k: "Fabric", v: "Premium Embroidered Chiffon Shirt, Raw Silk Trouser, Organza Dupatta" },
      { k: "Detail", v: "Intricate zari & thread embroidery with delicate pearl/sequin embellishments" },
      { k: "Fit", v: "Regular relaxed traditional fit" },
      { k: "Delivery", v: "1–2 Days across UAE (Free delivery on orders over AED 200)" },
    ],
    order: 3,
    sales: 80,
  },
  {
    slug: "rose-festive",
    name: "Rose Festive",
    label: "Sana Safinaz",
    line: "3-Piece Suits",
    subtitle: "Embroidered Lawn & Organza",
    category: "Formal Wear",
    seasons: ["Spring", "Summer"],
    tags: ["lawn", "festive", "eid", "ramadan", "formal", "stitched", "unstitched"],
    price: 125,
    badge: "Best Seller",
    image: "/images/p-rose-festive.jpg",
    gallery: ["/images/p-rose-festive.jpg"],
    details: [
      { k: "Fabric", v: "Embroidered lawn shirt, cambric trouser, organza dupatta" },
      { k: "Detail", v: "Tonal thread embroidery with a finished neckline" },
      { k: "Fit", v: "Regular relaxed traditional fit" },
      { k: "Delivery", v: "1–2 Days across UAE (Free delivery on orders over AED 200)" },
    ],
    order: 2,
    sales: 120,
  },
  {
    slug: "noir-embroidery",
    name: "Noir Embroidery",
    label: "Gul Ahmed",
    line: "2-Piece Suits",
    subtitle: "Embroidered Velvet & Silk",
    category: "Luxury Pret",
    seasons: ["Winter", "Autumn"],
    tags: ["velvet", "silk", "wedding", "formal", "luxury pret", "stitched", "under aed 100"],
    price: 75,
    badge: "Best Seller",
    image: "/images/p-noir-embroidery.jpg",
    gallery: ["/images/p-noir-embroidery.jpg"],
    details: [
      { k: "Fabric", v: "Embroidered velvet shirt with raw silk trouser" },
      { k: "Detail", v: "Gold thread floral embroidery across the front panel" },
      { k: "Fit", v: "Regular relaxed traditional fit" },
      { k: "Delivery", v: "1–2 Days across UAE (Free delivery on orders over AED 200)" },
    ],
    order: 1,
    sales: 140,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const sizes = ["XS", "S", "M", "L", "XL"] as const;
export type Size = (typeof sizes)[number];

export const sizeChart: Record<Size, { chest: number; waist: number; hip: number; shirt: number; trouser: number }> = {
  XS: { chest: 34, waist: 30, hip: 37, shirt: 42, trouser: 37 },
  S: { chest: 36, waist: 32, hip: 39, shirt: 43, trouser: 38 },
  M: { chest: 38, waist: 34, hip: 41, shirt: 44, trouser: 39 },
  L: { chest: 40, waist: 36, hip: 43, shirt: 45, trouser: 40 },
  XL: { chest: 43, waist: 39, hip: 46, shirt: 46, trouser: 41 },
};

export function searchProducts(query: string): Product[] {
  const tokens = query
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.replace(/[^a-z0-9.]/g, ""))
    .filter(Boolean);
  if (!tokens.length) return products;
  return products
    .map((p) => {
      const hay = [p.name, p.label, p.line, p.subtitle, p.category, ...p.tags, ...p.seasons].join(" ").toLowerCase().replace(/\./g, "");
      const score = tokens.reduce((s, t) => s + (hay.includes(t.replace(/\./g, "")) ? 1 : 0), 0);
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);
}
