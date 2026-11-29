import Link from "@/components/Link";
import { ChevronRight } from "lucide-react";

export { default as ProductImage } from "./ProductImage";

export function Stars({ value, count, small }: { value: number; count?: number; small?: boolean }) {
  // Text stars with a clipped overlay: ~10x lighter than 5 SVG icons per card.
  return (
    <span className="inline-flex items-center gap-1 text-xs text-slate-500" aria-label={`Rated ${value.toFixed(1)} out of 5`}>
      <span className="relative inline-block leading-none tracking-[1px] text-slate-200" style={{ fontSize: small ? 13 : 16 }} aria-hidden>
        ★★★★★
        <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-amber-400" style={{ width: `${(value / 5) * 100}%` }}>★★★★★</span>
      </span>
      <span className="font-semibold text-slate-700">{value.toFixed(1)}</span>
      {count !== undefined && <span>({count})</span>}
    </span>
  );
}

export function SectionHead({ title, href, sub, icon }: { title: string; href?: string; sub?: string; icon?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <h2 className="flex items-center gap-2 text-lg font-bold text-ink md:text-xl">
          {icon}
          {title}
        </h2>
        {sub && <p className="mt-0.5 text-sm text-slate-500">{sub}</p>}
      </div>
      {href && (
        <Link href={href} className="inline-flex shrink-0 items-center gap-1 rounded-full border border-brand/40 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-600 hover:bg-brand-50">
          View All <ChevronRight size={14} />
        </Link>
      )}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="no-scrollbar overflow-x-auto py-3 text-sm">
      <ol className="flex items-center gap-1.5 whitespace-nowrap text-slate-500">
        <li><Link href="/" className="hover:text-brand-600">Home</Link></li>
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <ChevronRight size={14} />
            {it.href ? <Link href={it.href} className="hover:text-brand-600">{it.label}</Link> : <span className="font-medium text-ink">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="relative overflow-hidden bg-ink text-white">
      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand/30" />
      <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-brand/20" />
      <div className="container-x relative py-10 md:py-14">
        <h1 className="text-2xl font-bold md:text-4xl">{title}</h1>
        {sub && <p className="mt-2 max-w-2xl text-white/75">{sub}</p>}
      </div>
    </div>
  );
}
