// YouStaCart catalogue: 3-level category tree built from real products (lib/catalog.json,
// generated from DummyJSON by scripts/build-catalog.mjs), plus vendors and brands.
import catalog from "./catalog.json";
import { extraProducts } from "./extra-products";

export type Leaf = { slug: string; name: string; emoji: string };
export type Sub = { slug: string; name: string; children: Leaf[] };
export type Category = {
  slug: string;
  name: string;
  emoji: string;
  hue: number;
  banner: string; // Unsplash photo id used on the category page header
  children: Sub[];
};

export type Vendor = {
  slug: string;
  name: string;
  emoji: string;
  tagline: string;
  city: string;
  since: number;
  rating: number;
  reviews: number;
  color: string;
  verified: boolean;
};

export type Brand = { slug: string; name: string; logo: string };
export type Review = { rating: number; comment: string; date: string; name: string };

export type Product = {
  id: number;
  slug: string;
  name: string;
  emoji: string; // fallback if the photo can't load
  hue: number;
  image: string; // thumbnail
  images: string[];
  price: number;
  mrp: number;
  discount: number; // percent
  rating: number;
  reviews: number;
  reviewList: Review[];
  stock: number;
  sold: number;
  brand: string; // brand slug
  vendor: string; // vendor slug
  cat: string;
  sub: string;
  leaf: string;
  colors: string[];
  sizes: string[];
  tags: ("featured" | "flash" | "new" | "best" | "top" | "clearance" | "deal")[];
  description: string;
  highlights: string[];
  specs: [string, string][];
};

type Raw = (typeof catalog)[number];

const s = (name: string) =>
  name
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const unsplash = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;

// [leafName, emoji, productIds]
type LeafDef = [string, string, number[]];
type CatDef = { name: string; emoji: string; hue: number; banner: string; vendors: string[]; inr: number; subs: [string, LeafDef[]][] };

const defs: CatDef[] = [
  {
    name: "Electronics", emoji: "📱", hue: 210, banner: "1498049794561-7780e7231661", vendors: ["technova", "gadget-galaxy"], inr: 85,
    subs: [
      ["Mobiles & Tablets", [
        ["Apple iPhones", "📱", [123, 124, 122, 121]],
        ["Samsung Galaxy", "📱", [133, 132, 131]],
        ["Oppo Phones", "📱", [126, 127, 125]],
        ["Realme Phones", "📱", [130, 129, 128]],
        ["Vivo Phones", "📱", [136, 135, 134]],
        ["Tablets", "📲", [159, 160, 161]],
      ]],
      ["Laptops & Audio", [
        ["Laptops", "💻", [78, 79, 82, 80, 81]],
        ["Headphones & Speakers", "🎧", [101, 100, 107, 99, 103]],
      ]],
      ["Accessories", [
        ["Phone Accessories", "🔌", [106, 105, 102, 104, 108]],
        ["Camera & Selfie Gear", "📷", [112, 109, 111, 110]],
      ]],
    ],
  },
  {
    name: "Men's Fashion", emoji: "👔", hue: 152, banner: "1441986300917-64674bd600d8", vendors: ["urban-threads", "stylehub"], inr: 85,
    subs: [
      ["Clothing", [
        ["Shirts", "👔", [85, 83, 87, 86]],
        ["T-Shirts", "👕", [1001, 1004, 1002, 1003, 84]],
        ["Lowers & Jeans", "👖", [1011, 1013, 1012]],
      ]],
      ["Winter Wear", [
        ["Sweatshirts & Hoodies", "🧥", [1021, 1022, 1023, 1024]],
        ["Jackets", "🧥", [1035, 1031, 1032, 1033, 1034]],
      ]],
      ["Footwear", [["Sneakers & Sports Shoes", "👟", [88, 90, 91, 92, 89]]]],
      ["Accessories", [
        ["Men's Watches", "⌚", [98, 97, 95, 96, 94, 93]],
        ["Sunglasses", "🕶️", [156, 154, 155, 158, 157]],
      ]],
    ],
  },
  {
    name: "Women's Fashion", emoji: "👗", hue: 330, banner: "1483985988355-763728e1935b", vendors: ["stylehub", "urban-threads"], inr: 85,
    subs: [
      ["Clothing", [
        ["Dresses & Gowns", "👗", [177, 181, 178, 179, 180]],
        ["Frocks & Tops", "👚", [166, 164, 162, 165, 163]],
      ]],
      ["Footwear", [["Heels & Flats", "👠", [186, 187, 189, 188, 185]]]],
      ["Bags & Jewellery", [
        ["Handbags", "👜", [174, 173, 176, 172, 175]],
        ["Earrings", "💎", [182, 183, 184]],
        ["Women's Watches", "⌚", [192, 191, 190, 193, 194]],
      ]],
    ],
  },
  {
    name: "Home & Kitchen", emoji: "🏠", hue: 28, banner: "1555041469-a586c61ea9bc", vendors: ["homenest", "gadget-galaxy"], inr: 85,
    subs: [
      ["Furniture & Decor", [
        ["Furniture", "🛋️", [12, 11, 14, 13, 15]],
        ["Home Decor", "🪴", [47, 45, 43, 46, 44]],
      ]],
      ["Appliances & Cookware", [
        ["Kitchen Appliances", "🔌", [66, 56, 51, 61]],
        ["Cookware", "🍳", [71, 52, 68]],
      ]],
      ["Kitchen Tools & Dining", [
        ["Kitchen Tools", "🔪", [64, 53, 60, 50, 48, 72, 70, 57, 63, 54, 55, 77, 76]],
        ["Dining & Storage", "🍽️", [65, 73, 75, 67, 49, 59, 69, 74, 58, 62]],
      ]],
    ],
  },
  {
    name: "Beauty & Health", emoji: "💄", hue: 345, banner: "1596462502278-27bfdc403348", vendors: ["glowup-beauty"], inr: 85,
    subs: [
      ["Makeup & Fragrance", [
        ["Makeup", "💄", [2, 1, 4, 3, 5]],
        ["Perfumes", "🌸", [7, 8, 10, 9, 6]],
      ]],
      ["Personal Care", [["Skin & Body Care", "🧴", [119, 120, 118]]]],
    ],
  },
  {
    name: "Grocery", emoji: "🛒", hue: 95, banner: "1542838132-92c53300491e", vendors: ["freshbasket"], inr: 45,
    subs: [
      ["Fresh Produce", [
        ["Fresh Fruits", "🍎", [40, 30, 33, 16, 31]],
        ["Fresh Vegetables", "🥦", [25, 21, 35, 37, 26]],
      ]],
      ["Dairy, Meat & Eggs", [
        ["Meat & Seafood", "🥩", [24, 17, 19]],
        ["Dairy & Eggs", "🥛", [28, 32, 23]],
      ]],
      ["Pantry & Household", [
        ["Beverages", "🧃", [34, 29, 39, 42]],
        ["Staples & Health", "🍚", [38, 27, 20, 36]],
        ["Household & Pet", "🐾", [22, 18, 41]],
      ]],
    ],
  },
  {
    name: "Sports & Fitness", emoji: "🏏", hue: 190, banner: "1517836357463-d25dfeac3438", vendors: ["sportzone"], inr: 85,
    subs: [
      ["Cricket", [["Cricket Gear", "🏏", [143, 144, 142, 145]]]],
      ["Ball Sports", [
        ["Football, Basketball & Volleyball", "⚽", [147, 140, 137, 153, 141]],
        ["Baseball", "⚾", [139, 150, 138]],
      ]],
      ["Racket & Golf", [["Tennis, Badminton & Golf", "🎾", [152, 149, 151, 146, 148]]]],
    ],
  },
  {
    name: "Automotive", emoji: "🏍️", hue: 0, banner: "1558981806-ec527fa84c39", vendors: ["autohub"], inr: 85,
    subs: [
      ["Two Wheelers", [["Motorcycles & Scooters", "🏍️", [114, 115, 117, 113, 116]]]],
      ["Four Wheelers", [["Cars", "🚗", [170, 168, 171, 167, 169]]]],
    ],
  },
];

export const vendors: Vendor[] = [
  { slug: "technova", name: "TechNova Store", emoji: "⚡", tagline: "Genuine gadgets with GST invoice", city: "Bengaluru", since: 2017, rating: 4.8, reviews: 5310, color: "#1D4ED8", verified: true },
  { slug: "stylehub", name: "StyleHub", emoji: "✨", tagline: "Trend-first fashion for every occasion", city: "Mumbai", since: 2018, rating: 4.7, reviews: 2640, color: "#B4235A", verified: true },
  { slug: "urban-threads", name: "Urban Threads", emoji: "🧵", tagline: "Everyday menswear, made right", city: "Delhi", since: 2019, rating: 4.6, reviews: 1820, color: "#0B3B43", verified: true },
  { slug: "homenest", name: "HomeNest", emoji: "🏡", tagline: "Kitchen & décor that feels like home", city: "Jaipur", since: 2016, rating: 4.6, reviews: 3120, color: "#C2410C", verified: true },
  { slug: "gadget-galaxy", name: "Gadget Galaxy", emoji: "🪐", tagline: "Smart tech for smart homes", city: "Hyderabad", since: 2020, rating: 4.4, reviews: 960, color: "#6D28D9", verified: true },
  { slug: "glowup-beauty", name: "GlowUp Beauty", emoji: "🌷", tagline: "100% authentic beauty & care", city: "Pune", since: 2021, rating: 4.5, reviews: 1410, color: "#DB2777", verified: true },
  { slug: "freshbasket", name: "FreshBasket", emoji: "🥬", tagline: "Fresh groceries at your doorstep", city: "Noida", since: 2022, rating: 4.3, reviews: 780, color: "#2FAF40", verified: false },
  { slug: "sportzone", name: "SportZone", emoji: "🏆", tagline: "Gear up. Play harder.", city: "Kolkata", since: 2018, rating: 4.5, reviews: 1670, color: "#0E7490", verified: true },
  { slug: "autohub", name: "AutoHub Motors", emoji: "🏁", tagline: "Bikes & cars from authorised dealers", city: "Chennai", since: 2015, rating: 4.6, reviews: 540, color: "#B91C1C", verified: true },
];

// deterministic pseudo random so builds are stable
const rnd = (n: number) => {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};
// Indian-style price endings: 1,299 / 84,999
const nice = (x: number) => (x < 100 ? Math.max(9, Math.round(x / 5) * 5 - 1) : Math.round(x / 10) * 10 - 1);

const SIZES: Record<string, string[]> = {
  shirts: ["S", "M", "L", "XL", "XXL"],
  "t-shirts": ["S", "M", "L", "XL", "XXL"],
  "lowers-and-jeans": ["28", "30", "32", "34", "36"],
  "sweatshirts-and-hoodies": ["S", "M", "L", "XL", "XXL"],
  jackets: ["S", "M", "L", "XL"],
  "dresses-and-gowns": ["XS", "S", "M", "L", "XL"],
  "frocks-and-tops": ["XS", "S", "M", "L"],
  "sneakers-and-sports-shoes": ["6", "7", "8", "9", "10", "11"],
  "heels-and-flats": ["3", "4", "5", "6", "7", "8"],
};

const raw = new Map<number, Raw>([...(catalog as Raw[]), ...extraProducts].map((r) => [r.id, r]));
const brandMap = new Map<string, Brand>();
const STORE_BRAND = { slug: "youstacart-essentials", name: "YouStaCart Essentials" };

function brandFor(r: Raw): Brand {
  const name = r.brand ?? STORE_BRAND.name;
  const slug = r.brand ? s(r.brand) : STORE_BRAND.slug;
  if (!brandMap.has(slug)) brandMap.set(slug, { slug, name, logo: r.thumbnail });
  return brandMap.get(slug)!;
}

export const categories: Category[] = [];
export const products: Product[] = [];

for (const c of defs) {
  const cat: Category = { slug: s(c.name), name: c.name, emoji: c.emoji, hue: c.hue, banner: c.banner, children: [] };
  categories.push(cat);
  for (const [subName, leaves] of c.subs) {
    const sub: Sub = { slug: s(subName), name: subName, children: [] };
    cat.children.push(sub);
    leaves.forEach(([leafName, emoji, ids], li) => {
      const leaf: Leaf = { slug: s(leafName), name: leafName, emoji };
      sub.children.push(leaf);
      ids.forEach((rid, pi) => {
        const r = raw.get(rid);
        if (!r) throw new Error(`catalog is missing product ${rid}`);
        const price = nice(r.usd * c.inr);
        const mrp = Math.max(price, nice(price / (1 - r.discount / 100)));
        const discount = Math.round(((mrp - price) / mrp) * 100);
        const b = brandFor(r);
        const x = rnd(rid);
        const y = rnd(rid * 7);
        const tags: Product["tags"] = [];
        if (pi === 0) tags.push("featured");
        if (x > 0.78 || discount >= 17) tags.push("flash");
        if (pi === ids.length - 1) tags.push("new");
        if (y > 0.65) tags.push("best");
        if (r.rating >= 4.5) tags.push("top");
        if (discount >= 15) tags.push("clearance");
        if (y < 0.15) tags.push("deal");
        products.push({
          id: rid,
          slug: `${s(r.title)}-${rid}`,
          name: r.title,
          emoji,
          hue: c.hue,
          image: r.thumbnail,
          images: r.images,
          price,
          mrp,
          discount,
          rating: Math.round(r.rating * 10) / 10,
          reviews: 18 + Math.floor(y * 460),
          reviewList: r.reviews,
          stock: r.stock,
          sold: Math.floor(40 + x * 2400),
          brand: b.slug,
          vendor: c.vendors[(li + pi) % c.vendors.length],
          cat: cat.slug,
          sub: sub.slug,
          leaf: leaf.slug,
          colors: [],
          sizes: SIZES[leaf.slug] ?? [],
          tags,
          description: r.description,
          highlights: [`Genuine ${b.name} product`, r.warranty, r.shipping, r.returnPolicy, "Cash on Delivery available"].filter(
            (h) => h && !/no warranty|no return/i.test(h),
          ),
          specs: [
            ["Brand", b.name],
            ["Category", `${cat.name} › ${sub.name} › ${leafName}`],
            ["SKU", r.sku],
            ["Weight", `${r.weight} kg`],
            ["Dimensions", `${r.dimensions.width} × ${r.dimensions.height} × ${r.dimensions.depth} cm`],
            ["Warranty", r.warranty],
            ["Return Policy", r.returnPolicy],
          ],
        });
      });
    });
  }
}

const brandCount = (slug: string) => products.filter((p) => p.brand === slug).length;
// Brands sorted by number of products (store brand last)
export const brands: Brand[] = [...brandMap.values()].sort((a, b) =>
  a.slug === STORE_BRAND.slug ? 1 : b.slug === STORE_BRAND.slug ? -1 : brandCount(b.slug) - brandCount(a.slug),
);

// ---------- helpers ----------
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productById = (id: number) => products.find((p) => p.id === id)!;
export const getVendor = (slug: string) => vendors.find((v) => v.slug === slug);
export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
/** "YouStaCart Assured": sold by a verified seller and rated 4★ or higher. */
export const isAssured = (p: Product) => p.rating >= 4 && !!getVendor(p.vendor)?.verified;
export const byTag = (t: Product["tags"][number]) => products.filter((p) => p.tags.includes(t));
export const categoryImage = (slug: string) => products.find((p) => p.cat === slug)!.image;
export const subImage = (catSlug: string, subSlug: string, leafSlug?: string) =>
  products.find((p) => p.cat === catSlug && p.sub === subSlug && (!leafSlug || p.leaf === leafSlug))!.image;

export function resolveCategoryPath(path: string[]) {
  const [c, sb, lf] = path;
  const cat = getCategory(c);
  if (!cat) return null;
  const sub = sb ? cat.children.find((x) => x.slug === sb) : undefined;
  if (sb && !sub) return null;
  const leaf = lf && sub ? sub.children.find((x) => x.slug === lf) : undefined;
  if (lf && !leaf) return null;
  if (path.length > 3) return null;
  const list = products.filter(
    (p) => p.cat === cat.slug && (!sub || p.sub === sub.slug) && (!leaf || p.leaf === leaf.slug),
  );
  return { cat, sub, leaf, products: list };
}

export function allCategoryPaths() {
  const out: string[][] = [];
  for (const c of categories) {
    out.push([c.slug]);
    for (const sb of c.children) {
      out.push([c.slug, sb.slug]);
      for (const l of sb.children) out.push([c.slug, sb.slug, l.slug]);
    }
  }
  return out;
}

export const productUrl = (p: Product) => `/product/${p.slug}`;
export const leafUrl = (p: Product) => `/category/${p.cat}/${p.sub}/${p.leaf}`;
export const leafName = (p: Product) =>
  getCategory(p.cat)!.children.find((x) => x.slug === p.sub)!.children.find((x) => x.slug === p.leaf)!.name;

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export const SITE = {
  name: "YouStaCart",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://youstacart.vercel.app",
  phone: "+91 12345 67890",
  email: "support@example.com",
  address: "123 Demo Street, Sample City, India 000000",
  tagline: "India's trusted multi-vendor marketplace",
};
