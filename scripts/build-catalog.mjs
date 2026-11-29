// Regenerates lib/catalog.json from the free DummyJSON product database (https://dummyjson.com).
// Run: node scripts/build-catalog.mjs
// Product photos stay on DummyJSON's CDN, so they use none of the Vercel bandwidth quota.
import { writeFileSync } from "node:fs";

const res = await fetch("https://dummyjson.com/products?limit=0");
const { products } = await res.json();
const slim = products.map((p) => ({
  id: p.id,
  title: p.title,
  description: p.description,
  category: p.category,
  usd: p.price,
  discount: p.discountPercentage,
  rating: p.rating,
  stock: p.stock,
  brand: p.brand ?? null,
  sku: p.sku,
  weight: p.weight,
  dimensions: p.dimensions,
  warranty: p.warrantyInformation,
  shipping: p.shippingInformation,
  returnPolicy: p.returnPolicy,
  tags: p.tags,
  thumbnail: p.thumbnail,
  images: p.images,
  reviews: p.reviews.map((r) => ({ rating: r.rating, comment: r.comment, date: r.date.slice(0, 10), name: r.reviewerName })),
}));
writeFileSync(new URL("../lib/catalog.json", import.meta.url), JSON.stringify(slim));
console.log(`wrote ${slim.length} products`);
