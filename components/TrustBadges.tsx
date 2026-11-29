import { BadgeCheck, Headphones, Lock, RotateCcw, ShieldCheck, Truck, Wallet } from "lucide-react";

/** Strip of store promises shown under the homepage hero. */
export function TrustBar() {
  const items = [
    { icon: ShieldCheck, t: "100% Secure Payments", d: "Encrypted & safe checkout" },
    { icon: BadgeCheck, t: "Verified Sellers", d: "Every vendor KYC-checked" },
    { icon: RotateCcw, t: "7-Day Easy Returns", d: "No-questions-asked" },
    { icon: Wallet, t: "Cash on Delivery", d: "Pay when it arrives" },
    { icon: Truck, t: "Free Delivery", d: "On orders above ₹499" },
    { icon: Headphones, t: "Customer Support", d: "Mon–Sat, 9 AM – 9 PM" },
  ];
  return (
    <div className="card no-scrollbar flex gap-2 overflow-x-auto p-3 md:grid md:grid-cols-3 md:p-4 xl:grid-cols-6">
      {items.map((x) => (
        <div key={x.t} className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2 md:shrink xl:gap-2 xl:px-1">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600"><x.icon size={20} /></span>
          <div className="leading-tight">
            <p className="whitespace-nowrap text-sm font-bold text-ink md:whitespace-normal">{x.t}</p>
            <p className="whitespace-nowrap text-xs text-slate-500 md:whitespace-normal">{x.d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const METHODS: [string, string, string][] = [
  ["UPI", "#5f259f", "#fff"],
  ["VISA", "#1a1f71", "#fff"],
  ["Mastercard", "#eb001b", "#fff"],
  ["RuPay", "#097a44", "#fff"],
  ["NetBanking", "#0b3b43", "#fff"],
  ["EMI", "#ff7a1a", "#fff"],
  ["COD", "#2faf40", "#fff"],
];

/** Accepted payment methods as small coloured pills. */
export function PaymentBadges({ small = false }: { small?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {METHODS.map(([m, bg, fg]) => (
        <span key={m} className={`rounded font-bold tracking-wide ${small ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-1 text-xs"}`} style={{ background: bg, color: fg }}>{m}</span>
      ))}
    </div>
  );
}

/** Reassurance block under Add to Cart / Buy Now on the product page. */
export function ProductTrust() {
  const items = [
    { icon: BadgeCheck, t: "Genuine Product" },
    { icon: RotateCcw, t: "7-Day Returns" },
    { icon: Wallet, t: "COD Available" },
    { icon: Truck, t: "Fast Delivery" },
  ];
  return (
    <div className="mt-4 rounded-xl border border-brand/30 bg-brand-50/60 p-4">
      <div className="grid grid-cols-4 gap-2 text-center">
        {items.map((x) => (
          <div key={x.t} className="flex flex-col items-center gap-1">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-brand-600 shadow-sm"><x.icon size={19} /></span>
            <span className="text-[11px] font-semibold leading-tight text-ink sm:text-xs">{x.t}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-brand/20 pt-3">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-ink"><Lock size={14} className="text-brand-600" /> Safe &amp; Secure Payments</span>
        <PaymentBadges small />
      </div>
    </div>
  );
}

/** Secure-checkout reassurance for cart & checkout summaries. */
export function CheckoutTrust() {
  return (
    <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 text-xs text-slate-600">
      <p className="flex items-center gap-2 font-semibold text-ink"><Lock size={15} className="text-brand-600" /> 100% Secure Checkout · SSL encrypted</p>
      <p className="flex items-center gap-2"><ShieldCheck size={15} className="text-brand-600" /> Your payment details are never stored on our servers</p>
      <p className="flex items-center gap-2"><RotateCcw size={15} className="text-brand-600" /> Easy 7-day returns &amp; full refund on cancellations</p>
      <PaymentBadges small />
    </div>
  );
}

/** "Assured" tag for products from verified sellers with good ratings. */
export function AssuredBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white ${className}`} title="YouStaCart Assured: verified seller, quality checked, fast delivery">
      <BadgeCheck size={12} className="text-brand" /> Assured
    </span>
  );
}

/** Row of store guarantees for the footer. */
export function FooterTrust() {
  const items = [
    { icon: Lock, t: "SSL Secured", d: "256-bit encrypted site" },
    { icon: BadgeCheck, t: "Verified Sellers", d: "KYC-checked vendors" },
    { icon: ShieldCheck, t: "Buyer Protection", d: "Refund if not delivered" },
    { icon: RotateCcw, t: "Easy Returns", d: "7-day return policy" },
  ];
  return (
    <div className="border-t border-white/10">
      <div className="container-x grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
        {items.map((x) => (
          <div key={x.t} className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brand/40 text-brand"><x.icon size={19} /></span>
            <div className="leading-tight"><p className="text-sm font-semibold text-white">{x.t}</p><p className="text-xs text-white/60">{x.d}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
