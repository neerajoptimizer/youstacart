import { Suspense } from "react";
import type { Metadata } from "next";
import ProductsSearch from "./ProductsSearch";

export const metadata: Metadata = { title: "All Products", description: "Search and shop all products on YouStaCart." };

export default function ProductsPage() {
  return (
    <div className="container-x pb-6">
      <Suspense fallback={<div className="py-20 text-center text-slate-400">Loading products…</div>}>
        <ProductsSearch />
      </Suspense>
    </div>
  );
}
