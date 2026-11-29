# YouStaCart — Multi-Vendor E-commerce (Next.js)

Responsive multi-vendor marketplace storefront built with **Next.js 16 (App Router) + Tailwind CSS 4 + TypeScript**.
Brand colours come from the YouStaCart logo: green `#2FAF40`, deep teal `#0B3B43`, orange accent `#FF7A1A`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Deploy on Vercel

1. Import the GitHub repo in Vercel → **Add New… → Project**.
2. Keep **Root Directory** as `./` (Framework preset: Next.js is auto-detected).
3. Optional env var: `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (used for sitemap / SEO).
4. Deploy.
5. Follow **[VERCEL-FREE-PLAN.md](VERCEL-FREE-PLAN.md)** to switch on the free Firewall rules that keep bots from using up the Hobby quota.

## Catalogue (3-level categories)

**210 products**: 194 real products (iPhone, Samsung Galaxy, MacBook, Nike, Puma, Rolex, Dior, Chanel, Gucci…) with real photos,
descriptions and customer reviews from the free [DummyJSON](https://dummyjson.com) product database, plus 16 men's
T-shirts, lowers, hoodies and winter jackets with Unsplash photos (`lib/extra-products.ts`).

- 8 categories → 21 sub categories → 40 sub-sub categories, **at least 3 products in each**.
- Prices converted to ₹; 9 vendors; brands generated from the products.
- `lib/catalog.json` holds the product data (regenerate with `node scripts/build-catalog.mjs`);
  `lib/data.ts` maps products into the category tree — edit the `defs` list to move products between categories.
- Product photos load from DummyJSON's CDN and banner photos from Unsplash (free licence), so **images use none of
  the Vercel bandwidth quota**. If a product photo ever fails to load, a category icon is shown instead.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: category mega menu, hero slider, categories, flash deal + countdown, featured products, featured deal, clearance sale, banner, top sellers, deal of the day, latest products, new arrivals, best selling, top rated, brands, per-category rails |
| `/categories` | Full category tree |
| `/category/[cat]`, `/category/[cat]/[sub]`, `/category/[cat]/[sub]/[subsub]` | Listing with filters (price, brand, rating, discount, stock) and sorting |
| `/product/[slug]` | Product detail: gallery, variants, qty, offers, pincode check, seller box, description/specs/reviews tabs, similar & seller products |
| `/products?q=` | Search / all products |
| `/deals`, `/brands`, `/brand/[slug]`, `/vendors`, `/vendor/[slug]` | Deals, brands and vendor storefronts |
| `/cart`, `/checkout`, `/order-success`, `/wishlist` | Cart (coupon `YOUSTA10`), checkout, confirmation, wishlist |
| `/login`, `/register`, `/account`, `/track-order` | Customer account (demo, stored in the browser) |
| `/sell` | Become a seller (vendor registration) |
| `/about`, `/contact`, `/faq`, `/privacy-policy`, `/terms`, `/refund-policy`, `/shipping-policy` | Info & legal |

Cart, wishlist, login and orders are stored in the browser (localStorage) — this is a front-end demo.
Connect a backend (database, auth, Razorpay/Stripe) for real orders and payments.
