import Link from "@/components/Link";
import Image from "next/image";
import { Mail, MapPin, Phone, Truck, ShieldCheck, RotateCcw, BadgeCheck } from "lucide-react";
import { categories, SITE } from "@/lib/data";
import Newsletter from "./Newsletter";

export function Features() {
  const items = [
    { icon: Truck, t: "Fast Delivery", d: "Across 19,000+ pin codes" },
    { icon: ShieldCheck, t: "Safe Payment", d: "UPI, Cards, COD & EMI" },
    { icon: RotateCcw, t: "7 Days Return", d: "Easy no-question returns" },
    { icon: BadgeCheck, t: "100% Authentic", d: "From verified sellers" },
  ];
  return (
    <section className="container-x my-8">
      <div className="grid grid-cols-2 gap-3 rounded-2xl bg-brand-50 p-4 md:grid-cols-4 md:p-6">
        {items.map((f) => (
          <div key={f.t} className="flex flex-col items-center gap-2 text-center md:flex-row md:text-left">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-brand-600 shadow-sm"><f.icon size={22} /></span>
            <div>
              <p className="text-sm font-bold text-ink">{f.t}</p>
              <p className="text-xs text-slate-500">{f.d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const ANDROID = "M17.52 15.34a1 1 0 1 1 0-2 1 1 0 0 1 0 2m-11.04 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2m11.4-6.02 2-3.46a.42.42 0 0 0-.72-.42l-2.02 3.51A12.4 12.4 0 0 0 12 7.85c-1.85 0-3.59.39-5.14 1.1L4.84 5.45a.42.42 0 0 0-.72.42l2 3.46C2.69 11.19.34 14.66 0 18.76h24c-.34-4.1-2.69-7.57-6.12-9.44";
const APPLE = "M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z";

const Social = ({ d, label }: { d: string; label: string }) => (
  <a href="#" aria-label={label} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-brand">
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d={d} /></svg>
  </a>
);

export default function Footer() {
  return (
    <footer className="mt-12 bg-ink pb-20 text-white/80 lg:pb-0">
      <div className="container-x grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="inline-block rounded-xl bg-white px-3 py-2">
            <Image src="/logo.png" alt="YouStaCart" width={400} height={156} className="h-11 w-auto" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{SITE.tagline}. Shop from thousands of verified sellers across fashion, electronics, home, beauty, grocery and more.</p>
          <ul className="mt-5 space-y-2 text-sm">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brand" /> {SITE.address}</li>
            <li className="flex gap-2"><Phone size={16} className="shrink-0 text-brand" /> {SITE.phone}</li>
            <li className="flex gap-2"><Mail size={16} className="shrink-0 text-brand" /> {SITE.email}</li>
          </ul>
          <div className="mt-5 flex gap-2">
            <Social label="Facebook" d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.5V11H7v4h3v9h4v-9h3l1-4h-4V8.6c0-.4.3-.6.6-.6z" />
            <Social label="Instagram" d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm5.5-9a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2zm0 2A3.5 3.5 0 004 7.5v9A3.5 3.5 0 007.5 20h9a3.5 3.5 0 003.5-3.5v-9A3.5 3.5 0 0016.5 4h-9z" />
            <Social label="X" d="M17.5 3h3.1l-6.8 7.8L21.8 21h-6.3l-4.9-6.4L5 21H1.9l7.3-8.3L1.5 3h6.4l4.4 5.9L17.5 3zm-1.1 16.2h1.7L7.1 4.7H5.3l11.1 14.5z" />
            <Social label="YouTube" d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.6 12c0 1.6.1 3.2.4 4.8a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8zM9.8 15V9l5.8 3-5.8 3z" />
          </div>
        </div>
        <div className="lg:col-span-2">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Categories</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => <li key={c.slug}><Link href={`/category/${c.slug}`} className="hover:text-brand">{c.name}</Link></li>)}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[["About Us", "/about"], ["Contact Us", "/contact"], ["All Vendors", "/vendors"], ["Brands", "/brands"], ["Today's Deals", "/deals"], ["Become a Seller", "/sell"], ["FAQ", "/faq"]].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-brand">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Newsletter</h3>
          <p className="mb-3 text-sm">Subscribe for exclusive offers and the latest drops.</p>
          <Newsletter />
          <h3 className="mb-3 mt-6 text-sm font-bold uppercase tracking-wider text-white">Customer Care</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {[["My Account", "/account"], ["Track Order", "/track-order"], ["Wishlist", "/wishlist"], ["Shipping Policy", "/shipping-policy"], ["Refund Policy", "/refund-policy"], ["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"]].map(([l, h]) => (
              <Link key={h} href={h} className="hover:text-brand">{l}</Link>
            ))}
          </div>
          <h3 className="mb-3 mt-6 text-sm font-bold uppercase tracking-wider text-white">Get the App</h3>
          <div className="flex flex-wrap gap-3">
            {[
              { os: "Android", store: "Google Play", d: ANDROID },
              { os: "iOS", store: "App Store", d: APPLE },
            ].map((a) => (
              <div key={a.os} aria-label={`${a.os} app coming soon`} className="relative flex min-w-40 items-center gap-3 rounded-xl border border-white/20 bg-black/30 px-4 py-2.5 text-white">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden><path d={a.d} /></svg>
                <span className="leading-tight">
                  <span className="block text-[10px] uppercase tracking-wider text-white/60">Coming soon on</span>
                  <span className="block text-sm font-semibold">{a.store}</span>
                </span>
                <span className="absolute -right-2 -top-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-white">Soon</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs md:flex-row">
          <p>© {new Date().getFullYear()} YouStaCart. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            {["UPI", "VISA", "Mastercard", "RuPay", "NetBanking", "COD"].map((m) => (
              <span key={m} className="rounded bg-white px-2 py-1 font-bold text-ink">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
