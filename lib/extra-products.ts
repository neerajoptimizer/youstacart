// Extra men's clothing (T-shirts, lowers, hoodies, winter jackets) that the DummyJSON catalogue doesn't have.
// Photos are from Unsplash (free licence) and load from Unsplash's CDN, so they use no Vercel bandwidth.
import type catalog from "./catalog.json";

type Raw = (typeof catalog)[number];

const photo = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${w}&q=70&auto=format&fit=crop`;

const NAMES = ["Rahul S.", "Aman K.", "Vikas P.", "Arjun M.", "Rohit D.", "Karan T.", "Sahil B.", "Nikhil R."];
const COMMENTS = ["Great fit and quality!", "Fabric feels premium, worth the price.", "Exactly as shown in the photo.", "Comfortable for daily wear.", "Fast delivery, good packing.", "Colour is perfect, highly recommend."];

// [id, title, inr price, discount %, rating, brand, unsplash photo id, description]
const ITEMS: [number, string, number, number, number, string, string, string][] = [
  // T-shirts
  [1001, "Classic White Crew Neck T-Shirt", 499, 38, 4.4, "UrbanEdge", "1521572163474-6864f9cf17ab", "Soft 100% combed cotton crew neck tee with a regular fit. A wardrobe essential that pairs with jeans, joggers or chinos."],
  [1002, "Black Printed Slogan T-Shirt", 549, 31, 4.2, "UrbanEdge", "1583743814966-8936f5b7be1a", "Bio-washed cotton T-shirt with a minimal front print, ribbed neckline and pre-shrunk fabric that keeps its shape."],
  [1003, "Black Badge Print Cotton T-Shirt", 599, 33, 4.3, "Stridex", "1618354691373-d851c5c3a990", "Breathable 180 GSM cotton tee with a chest badge print. Ideal for casual outings and everyday wear."],
  [1004, "Beige Graphic Print Oversized T-Shirt", 699, 36, 4.5, "Stridex", "1576566588028-4147f3842f27", "Oversized drop-shoulder fit with a bold front graphic. Heavyweight cotton for a premium streetwear look."],
  // Lowers & jeans
  [1011, "Khaki Slim Fit Cargo Joggers", 1199, 40, 4.3, "DenimCo", "1473966968600-fa801b869a1a", "Stretchable cotton-twill joggers with elasticated cuffs, side pockets and a drawstring waist for all-day comfort."],
  [1012, "Black Regular Fit Track Pants", 899, 40, 4.1, "Stridex", "1624378439575-d8705ad7ae80", "Lightweight, quick-dry track pants with zip pockets — perfect for the gym, running or lounging at home."],
  [1013, "Stretch Denim Jeans (Mid Blue & Black)", 1499, 42, 4.4, "DenimCo", "1542272604-787c3835535d", "Classic five-pocket stretch denim with a comfortable mid-rise slim fit. Available in mid blue and black wash."],
  // Sweatshirts & hoodies
  [1021, "Grey Melange Pullover Hoodie", 1299, 41, 4.5, "CozyKnit", "1556821840-3a63f95609a7", "Warm fleece-lined hoodie with a double-layer hood and kangaroo pocket. Soft brushed interior for chilly days."],
  [1022, "Beige Oversized Hoodie", 1399, 39, 4.4, "CozyKnit", "1564557287817-3785e38ec1f5", "Relaxed oversized hoodie in a neutral beige tone, made from a cotton-rich fleece blend with ribbed cuffs."],
  [1023, "Black Crew Neck Sweatshirt", 1099, 38, 4.2, "UrbanEdge", "1572495641004-28421ae52e52", "Classic crew neck sweatshirt with a subtle chest print. Cotton fleece that keeps you warm without the bulk."],
  [1024, "White Essential Sweatshirt", 999, 38, 4.3, "CozyKnit", "1620799140408-edc6dcb6d633", "Clean, minimal white sweatshirt in soft brushed fleece. Layers easily under jackets for winter."],
  // Jackets
  [1031, "Olive Utility Parka Jacket", 3499, 42, 4.5, "NorthPeak", "1548883354-94bcfe321cbb", "Water-resistant utility parka with a hood, four front pockets and a quilted lining for cold winter mornings."],
  [1032, "Black Faux Leather Biker Jacket", 2999, 40, 4.6, "NorthPeak", "1551028719-00167b16eac5", "Classic asymmetric biker jacket in premium faux leather with zip pockets and a soft inner lining."],
  [1033, "Denim Jacket with Sherpa Collar", 2499, 38, 4.4, "DenimCo", "1611312449408-fcece27cdbb7", "Rugged indigo denim jacket with a corduroy collar and warm sherpa lining — a winter classic."],
  [1034, "Rust Bomber Jacket", 1999, 43, 4.2, "NorthPeak", "1591047139829-d91aecb6caea", "Lightweight satin-finish bomber with ribbed collar, cuffs and hem plus a utility sleeve pocket."],
  [1035, "Sherpa Lined Aviator Jacket", 4499, 40, 4.7, "NorthPeak", "1559551409-dadc959f76b8", "Vintage-style aviator jacket with thick sherpa lining and collar. Built for the coldest days of the year."],
];

export const extraProducts: Raw[] = ITEMS.map(([id, title, inr, discount, rating, brand, img, description]) => ({
  id,
  title,
  description,
  category: "mens-clothing",
  usd: inr / 85, // data.ts converts back to ₹ (price stays exactly `inr`)
  discount,
  rating,
  stock: 20 + (id % 60),
  brand,
  sku: `YSC-M-${id}`,
  weight: 1,
  dimensions: { width: 30, height: 5, depth: 40 },
  warranty: "No warranty",
  shipping: "Ships in 1-2 business days",
  returnPolicy: "7 days return policy",
  tags: ["mens-clothing"],
  thumbnail: photo(img, 500),
  images: [photo(img, 1000)],
  reviews: [0, 1, 2].map((k) => ({
    rating: k === 2 ? 4 : 5,
    comment: COMMENTS[(id + k) % COMMENTS.length],
    date: `2026-1${k}-0${(id % 8) + 1}`,
    name: NAMES[(id + k) % NAMES.length],
  })),
}));
