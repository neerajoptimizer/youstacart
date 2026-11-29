"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type Slide = {
  kicker: string;
  title: string;
  sub: string;
  cta: string;
  href: string;
  photo?: string; // full-bleed background photo
  products?: string[]; // transparent product cut-outs (shown on a gradient)
  bg?: string;
};

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [slides.length]);
  const s = slides[i];
  return (
    <div className="relative h-[260px] overflow-hidden rounded-2xl sm:h-[320px] md:h-[400px]" style={{ background: s.bg ?? "#0b3b43" }}>
      {slides.map((sl, k) =>
        sl.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={k} src={sl.photo} alt="" loading="eager" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`} />
        ) : null,
      )}
      {s.photo && <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />}
      {s.products && (
        <div key={`p${i}`} className="fade-up absolute inset-y-0 right-0 w-[48%]">
          {/* eslint-disable @next/next/no-img-element */}
          <img src={s.products[0]} alt="" className="absolute left-1/2 top-1/2 h-[78%] -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-2xl" />
          {s.products[1] && <img src={s.products[1]} alt="" className="absolute right-[2%] top-[6%] h-[34%] rotate-6 object-contain drop-shadow-xl" />}
          {s.products[2] && <img src={s.products[2]} alt="" className="absolute bottom-[8%] left-[0%] h-[32%] -rotate-6 object-contain drop-shadow-xl" />}
          {/* eslint-enable @next/next/no-img-element */}
        </div>
      )}
      <div key={i} className={`fade-up relative flex h-full max-w-[58%] flex-col justify-center p-6 md:max-w-[52%] md:p-12 ${s.photo ? "text-white" : "text-ink"}`}>
        <p className={`text-xs font-bold uppercase tracking-widest md:text-sm ${s.photo ? "text-brand-100" : "text-brand-600"}`}>{s.kicker}</p>
        <p className="mt-2 text-xl font-extrabold leading-tight sm:text-3xl md:text-5xl">{s.title}</p>
        <p className={`mt-2 hidden text-sm sm:block md:text-lg ${s.photo ? "text-white/85" : "text-slate-600"}`}>{s.sub}</p>
        <Link href={s.href} className="btn btn-accent mt-4 w-fit whitespace-nowrap !px-4 !py-2 text-sm md:mt-7 md:!px-5 md:!py-2.5 md:text-base">{s.cta} →</Link>
      </div>
      <button aria-label="Previous slide" onClick={() => setI((i + slides.length - 1) % slides.length)} className="absolute left-2 top-1/2 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/80 shadow md:grid"><ChevronLeft size={18} /></button>
      <button aria-label="Next slide" onClick={() => setI((i + 1) % slides.length)} className="absolute right-2 top-1/2 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/80 shadow md:grid"><ChevronRight size={18} /></button>
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
        {slides.map((_, k) => (
          <button key={k} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-accent" : "w-2 bg-white/70"}`} />
        ))}
      </div>
    </div>
  );
}
