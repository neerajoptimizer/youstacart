import Link from "@/components/Link";
import { Flame, Trophy, Award, Zap, Info, Headphones, HelpCircle, Truck } from "lucide-react";
import { brands, byTag, categories, categoryImage, inr, productById, products, productUrl, unsplash, vendors } from "@/lib/data";
import CategoryMenu from "@/components/CategoryMenu";
import HeroSlider from "@/components/HeroSlider";
import Countdown from "@/components/Countdown";
import Rail from "@/components/Rail";
import ProductCard from "@/components/ProductCard";
import VendorCard from "@/components/VendorCard";
import { Features } from "@/components/Footer";
import { TrustBar } from "@/components/TrustBadges";
import { Quote } from "lucide-react";
import { ProductImage, SectionHead } from "@/components/ui";

export default function Home() {
  const flash = byTag("flash").slice(0, 10);
  const featured = byTag("featured").slice(0, 12);
  const clearance = [...byTag("clearance")].sort((a, b) => b.discount - a.discount).slice(0, 10);
  const featuredDeal = [...products].filter((p) => p.cat !== "automotive").sort((a, b) => b.mrp - b.price - (a.mrp - a.price)).slice(0, 4);
  const latest = byTag("new").slice(-8).reverse();
  const newArrivals = byTag("new").slice(0, 4);
  const best = [...products].sort((a, b) => b.sold - a.sold).slice(0, 6);
  const top = [...products].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 6);
  const dotd = [...products].filter((p) => p.cat !== "automotive" && p.stock > 0).sort((a, b) => b.mrp - b.price - (a.mrp - a.price))[0];

  // one 5★ review from each of six different categories
  const testimonials = categories.slice(0, 7).flatMap((c) => {
    const p = products.find((x) => x.cat === c.slug && x.reviewList.some((r) => r.rating === 5 && r.comment.length > 18));
    return p ? [{ p, r: p.reviewList.find((r) => r.rating === 5 && r.comment.length > 18)! }] : [];
  }).slice(0, 6);

  return (
    <div className="space-y-6 pb-4 md:space-y-8">
      {/* HERO */}
      <section className="container-x mt-4 grid gap-4 lg:grid-cols-[256px_1fr] xl:grid-cols-[256px_1fr_260px]">
        <aside className="card hidden lg:block"><CategoryMenu /></aside>
        <HeroSlider
          slides={[
            { kicker: "Hot deals on cool gadgets", title: "iPhone 13 Pro, AirPods Max & more", sub: "Genuine Apple, Samsung, Oppo & Vivo with brand warranty", cta: "Shop Electronics", href: "/category/electronics", products: [productById(123).images[0], productById(101).image, productById(106).image], bg: "linear-gradient(120deg,#e9f7ec 0%,#d3efd9 55%,#bfe6c7 100%)" },
            { kicker: "New season fashion", title: "Style that turns heads", sub: "Dresses, handbags, watches & sneakers from top brands", cta: "Shop Fashion", href: "/category/womens-fashion", photo: unsplash("1483985988355-763728e1935b", 1400) },
            { kicker: "Home makeover sale", title: "Furniture & décor you'll love", sub: "Sofas, beds, lamps and kitchen essentials", cta: "Shop Home", href: "/category/home-and-kitchen", photo: unsplash("1555041469-a586c61ea9bc", 1400) },
          ]}
        />
        <div className="hidden grid-rows-2 gap-4 xl:grid">
          {[
            { href: "/category/beauty-and-health", img: "1596462502278-27bfdc403348", k: "Beauty Week", t: "Makeup & perfumes", c: "from Dior, Chanel & Gucci" },
            { href: "/category/grocery", img: "1542838132-92c53300491e", k: "Daily Fresh", t: "Fresh groceries", c: "farm-fresh, best prices" },
          ].map((b) => (
            <Link key={b.href} href={b.href} className="group relative overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={unsplash(b.img, 520)} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-100">{b.k}</p>
                <p className="text-lg font-bold leading-tight">{b.t}</p>
                <p className="text-sm text-white/80">{b.c}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-x"><TrustBar /></section>

      {/* CATEGORY CIRCLES */}
      <section className="container-x">
        <div className="card p-4 md:p-6">
          <SectionHead title="Shop by Categories" href="/categories" />
          <div className="no-scrollbar flex gap-4 overflow-x-auto md:grid md:grid-cols-8">
            {categories.map((c) => (
              <Link key={c.slug} href={`/category/${c.slug}`} className="group flex w-20 shrink-0 flex-col items-center gap-2 text-center md:w-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={categoryImage(c.slug)} alt="" loading="lazy" className="h-16 w-16 rounded-full object-contain p-2.5 ring-2 ring-transparent transition group-hover:ring-brand md:h-20 md:w-20" style={{ background: `hsl(${c.hue} 60% 94%)` }} />
                <span className="text-xs font-medium text-slate-700 group-hover:text-brand-600 md:text-sm">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FLASH DEAL */}
      <section className="container-x">
        <div className="rounded-2xl bg-gradient-to-r from-brand-50 to-[#e6f3f1] p-4 md:p-6">
          <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
            <div className="flex flex-col justify-center rounded-2xl bg-ink p-6 text-white">
              <p className="flex items-center gap-2 text-2xl font-extrabold"><Zap className="fill-accent text-accent" /> FLASH DEAL</p>
              <p className="mb-4 mt-1 text-sm text-white/75">Hurry up! The offer is limited. Grab while it lasts.</p>
              <Countdown />
              <Link href="/deals" className="btn btn-accent mt-5 w-full">View All Deals</Link>
            </div>
            <Rail item="w-[46%] sm:w-[31%] md:w-[23.5%]">{flash.map((p) => <ProductCard key={p.slug} slug={p.slug} />)}</Rail>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container-x">
        <div className="card p-4 md:p-6">
          <SectionHead title="Featured Products" href="/products?tag=featured" />
          <Rail>{featured.map((p) => <ProductCard key={p.slug} slug={p.slug} />)}</Rail>
        </div>
      </section>

      {/* FEATURED DEAL */}
      <section className="container-x">
        <div className="rounded-2xl bg-[#e8f4ff] p-4 md:p-6">
          <SectionHead title="Featured Deal" sub="See the latest deals and exciting new offers!" href="/deals" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDeal.map((p) => <ProductCard key={p.slug} slug={p.slug} variant="row" />)}
          </div>
        </div>
      </section>

      {/* CLEARANCE */}
      <section className="container-x">
        <div className="card p-4 md:p-6">
          <SectionHead title="" href="/products?tag=clearance" icon={<span className="rounded-r-full bg-accent px-4 py-1 text-sm font-extrabold uppercase tracking-wide text-white">🔥 Clearance Sale</span>} />
          <Rail>{clearance.map((p) => <ProductCard key={p.slug} slug={p.slug} variant="save" />)}</Rail>
        </div>
      </section>

      {/* BIG BANNER */}
      <section className="container-x">
        <Link href="/category/electronics/laptops-and-audio/headphones-and-speakers" className="group relative block overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={unsplash("1505740420928-5e560c06d30e", 1600)} alt="Headphones" loading="lazy" className="h-64 w-full object-cover object-[70%_50%] transition duration-700 group-hover:scale-105 md:h-96" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent md:via-ink/60" />
          <div className="absolute inset-y-0 left-0 flex max-w-2xl flex-col justify-center p-6 text-white md:p-14">
            <p className="text-2xl font-bold leading-tight md:text-4xl lg:text-5xl">Dive Into A World Of<br /><span className="text-brand">Crystal Clear Sound</span></p>
            <p className="mt-3 text-sm text-white/80 md:text-base">AirPods Max, Beats, Echo &amp; HomePod — genuine, with brand warranty.</p>
            <span className="btn btn-primary mt-5 w-fit">BUY NOW</span>
          </div>
        </Link>
      </section>

      {/* TOP SELLERS */}
      <section className="container-x">
        <div className="card p-4 md:p-6">
          <SectionHead title="Top Sellers" href="/vendors" />
          <Rail item="w-[78%] sm:w-[46%] md:w-[31%] lg:w-[24%]">{vendors.map((v) => <VendorCard key={v.slug} v={v} />)}</Rail>
        </div>
      </section>

      {/* DEAL OF DAY + LATEST */}
      <section className="container-x grid gap-4 lg:grid-cols-[300px_1fr]">
        <div className="card overflow-hidden">
          <div className="flex items-center gap-3 border-b bg-brand-50 p-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white"><Flame size={18} /></span>
            <div><p className="text-sm font-bold uppercase text-ink">Deal of the Day</p><p className="text-xs text-slate-500">Limited stock only</p></div>
          </div>
          <div className="p-4">
            <Link href={productUrl(dotd)} className="group relative block overflow-hidden rounded-xl">
              <span className="absolute left-2 top-2 z-10 rounded bg-ink px-2 py-0.5 text-xs font-bold text-white">-{dotd.discount}%</span>
              <ProductImage src={dotd.image} alt={dotd.name} emoji={dotd.emoji} hue={dotd.hue} />
            </Link>
            <p className="mt-3 text-center font-semibold text-ink">{dotd.name}</p>
            <p className="mt-1 text-center"><span className="text-2xl font-bold text-ink">{inr(dotd.price)}</span> <span className="text-sm text-slate-400 line-through">{inr(dotd.mrp)}</span></p>
            <div className="mt-3 space-y-1 rounded-lg bg-slate-50 p-3 text-sm">
              <p className="flex justify-between"><span className="text-slate-500">You save</span><b className="text-brand-600">{inr(dotd.mrp - dotd.price)}</b></p>
              <p className="flex justify-between"><span className="text-slate-500">Availability</span><b className="text-brand-600">In Stock</b></p>
            </div>
            <Link href={productUrl(dotd)} className="btn btn-primary mt-4 w-full">Grab This Deal</Link>
          </div>
        </div>
        <div>
          <SectionHead title="Latest Products" href="/products?sort=new" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{latest.map((p) => <ProductCard key={p.slug} slug={p.slug} />)}</div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="container-x">
        <SectionHead title="New Arrivals" href="/products?tag=new" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{newArrivals.map((p) => <ProductCard key={p.slug} slug={p.slug} variant="row" />)}</div>
      </section>

      {/* BEST + TOP */}
      <section className="container-x grid gap-4 lg:grid-cols-2">
        {[
          { t: "Best Sellings", icon: <Trophy className="text-amber-500" size={20} />, list: best, href: "/products?sort=popular" },
          { t: "Top Rated", icon: <Award className="text-accent" size={20} />, list: top, href: "/products?sort=rating" },
        ].map((b) => (
          <div key={b.t} className="card p-4 md:p-6">
            <SectionHead title={b.t} icon={b.icon} href={b.href} />
            <div className="grid gap-3 sm:grid-cols-2">{b.list.map((p) => <ProductCard key={p.slug} slug={p.slug} variant="row" />)}</div>
          </div>
        ))}
      </section>

      {/* TWO BANNERS */}
      <section className="container-x grid gap-4 md:grid-cols-2">
        {[
          { href: "/category/electronics/laptops-and-audio/headphones-and-speakers", img: "1484704849700-f032a568e944", t: "Elevate Your\nAudio Experience", cta: "Explore Now" },
          { href: "/category/mens-fashion/footwear/sneakers-and-sports-shoes", img: "1600185365483-26d7a4cc7519", t: "Step Into Style\nNike, Puma & more", cta: "Shop Sneakers" },
        ].map((b) => (
          <Link key={b.href} href={b.href} className="group relative block min-h-48 overflow-hidden rounded-2xl md:min-h-56">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={unsplash(b.img, 900)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
            <div className="relative p-7 text-white md:p-9">
              <p className="whitespace-pre-line text-2xl font-bold leading-tight">{b.t}</p>
              <span className="btn mt-4 bg-white text-sm text-ink">{b.cta}</span>
            </div>
          </Link>
        ))}
      </section>

      {/* BRANDS */}
      <section className="container-x">
        <SectionHead title="Top Brands" href="/brands" />
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-1">
          {brands.map((b) => (
            <Link key={b.slug} href={`/brand/${b.slug}`} className="group flex w-24 shrink-0 flex-col items-center gap-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.logo} alt="" loading="lazy" className="h-20 w-20 rounded-full border border-slate-200 bg-white object-contain p-2.5 shadow-sm transition group-hover:border-brand" />
              <span className="line-clamp-2 text-center text-xs font-bold uppercase tracking-wide text-ink">{b.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* CATEGORY RAILS */}
      {categories.map((c) => (
        <section key={c.slug} className="container-x">
          <div className="card p-4 md:p-6">
            <SectionHead title={c.name.toUpperCase()} href={`/category/${c.slug}`} icon={<span>{c.emoji}</span>} />
            <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
              {c.children.map((sb) => (
                <Link key={sb.slug} href={`/category/${c.slug}/${sb.slug}`} className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-600">{sb.name}</Link>
              ))}
            </div>
            <Rail>{products.filter((p) => p.cat === c.slug && p.tags.length > 0).slice(0, 10).map((p) => <ProductCard key={p.slug} slug={p.slug} />)}</Rail>
          </div>
        </section>
      ))}

      {/* TESTIMONIALS */}
      <section className="container-x">
        <div className="card p-4 md:p-6">
          <SectionHead title="What Our Customers Say" sub="Real reviews from verified buyers" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map(({ p, r }) => (
              <figure key={p.id} className="relative flex flex-col rounded-2xl border border-slate-100 bg-slate-50/60 p-5">
                <Quote className="absolute right-4 top-4 text-brand/25" size={34} />
                <span className="text-amber-400">{"★".repeat(r.rating)}</span>
                <blockquote className="mt-2 flex-1 text-sm text-slate-700">“{r.comment}”</blockquote>
                <figcaption className="mt-4 flex items-center gap-3 border-t pt-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink font-bold text-white">{r.name[0]}</span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-sm font-semibold text-ink">{r.name}</span>
                    <span className="block truncate text-xs text-brand-600">✓ Verified buyer · {p.name}</span>
                  </span>
                  <Link href={productUrl(p)} className="shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.name} loading="lazy" className="h-12 w-12 rounded-lg bg-white object-contain p-1" />
                  </Link>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Features />

      <section className="container-x grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { icon: Info, t: "About Us", d: "Know about our company", h: "/about" },
          { icon: Headphones, t: "Contact Us", d: "We are here to help", h: "/contact" },
          { icon: HelpCircle, t: "FAQ", d: "Get all answers", h: "/faq" },
          { icon: Truck, t: "Track Order", d: "Where is my parcel?", h: "/track-order" },
        ].map((x) => (
          <Link key={x.t} href={x.h} className="card flex flex-col items-center p-5 text-center transition hover:shadow-md">
            <x.icon className="text-brand-600" size={28} />
            <p className="mt-2 font-semibold text-ink">{x.t}</p>
            <p className="text-xs text-slate-500">{x.d}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
