"use client";

import { useSearchParams } from "next/navigation";
import { brands, categories, getCategory, products, type Product } from "@/lib/data";
import ProductListing from "@/components/ProductListing";
import { Breadcrumbs } from "@/components/ui";

const TAG_TITLES: Record<string, string> = { featured: "Featured Products", new: "New Arrivals", clearance: "Clearance Sale", flash: "Flash Deals", best: "Best Sellers", top: "Top Rated" };

/** Search runs in the browser, so /products is a static page (no serverless function per search). */
export default function ProductsSearch() {
  const sp = useSearchParams();
  const q = (sp.get("q") ?? "").slice(0, 80);
  const cat = sp.get("cat") ?? "";
  const tag = sp.get("tag") ?? "";
  const sort = sp.get("sort") ?? "relevance";
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  let items: Product[] = products;
  if (cat) items = items.filter((p) => p.cat === cat);
  if (tag) items = items.filter((p) => p.tags.includes(tag as Product["tags"][number]));
  if (terms.length) {
    items = items.filter((p) => {
      const hay = [p.name, p.leaf, p.sub, getCategory(p.cat)!.name, brands.find((b) => b.slug === p.brand)?.name].join(" ").toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }
  const title = q ? `Results for “${q}”` : TAG_TITLES[tag] ?? (cat ? categories.find((c) => c.slug === cat)?.name : undefined) ?? "All Products";
  return (
    <>
      <Breadcrumbs items={[{ label: title }]} />
      <h1 className="mb-4 text-2xl font-bold text-ink">{title}</h1>
      <ProductListing key={`${q}|${cat}|${tag}|${sort}`} slugs={items.map((p) => p.slug)} initialSort={sort} />
    </>
  );
}
