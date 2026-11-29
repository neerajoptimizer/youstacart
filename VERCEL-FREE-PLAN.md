# Keeping YouStaCart on the Vercel Hobby (free) plan

Hobby is never charged. If a monthly limit runs out, Vercel **pauses that feature until the 30-day period resets**,
so the goal is to make sure junk traffic never eats the quota.

| Hobby monthly limit | How this site uses it |
| --- | --- |
| CDN (Edge) Requests – 1,000,000 | ~15–20 requests per first visit; link prefetching is off, so browsing doesn't multiply requests |
| Fast Data Transfer – 100 GB | Homepage ≈ 44 KB compressed, product page ≈ 16 KB; logo 7.6 KB and cached 30 days |
| Function Invocations – 1,000,000 / Active CPU – 4 h | **Zero**: every page is pre-rendered static HTML (search runs in the browser) |
| Image Transformations – 5,000 | **Zero**: `images.unoptimized` (no Image Optimization used) |
| Image bandwidth | **Zero**: product photos come from DummyJSON's CDN, banners from Unsplash's CDN |

Requests that the **Firewall denies or challenges do NOT count** toward CDN Requests or Fast Data Transfer
(Vercel docs: *"WAF deny, challenge, or rate-limit mitigated traffic does not incur CDN Requests or Fast Data Transfer"*).
So the cheapest bot is one the Firewall stops before it reaches the site.

## Already done in code

- All 374 pages are static (`○`/`●` in `next build` output, no `ƒ` routes) → no serverless usage.
- `components/Link.tsx`: link prefetch disabled site-wide.
- Product cards send only a product id to the browser (pages roughly halved in size).
- Logo shrunk 155 KB → 7.6 KB; logo/icons cached 30 days.
- `robots.txt` blocks AI scrapers & SEO crawlers (GPTBot, CCBot, Bytespider, AhrefsBot, SemrushBot, MJ12bot, …)
  and keeps bots out of cart/checkout/account and endless `?search` URLs.

## Vercel Firewall — ✅ configured on project `youstacart` (29 Nov 2026)

Everything below is already live. Keep it for reference or to re-create it on another project.
Check it anytime in Project → **Firewall**.

Project → **Firewall** (left sidebar).

### 1. Managed rulesets (free, don't use custom-rule slots)
Firewall → **Configure** → *Managed Rulesets*:
- **Bot Protection** → turn **On**, action **Challenge**.
- **AI Bots** → turn **On**, action **Deny**.

### 2. Custom rules (Hobby allows 3 — use them like this)
Firewall → **Configure** → **+ New Rule**, then **Publish**.

**Rule 1 — Rate limit (Hobby allows 1)**
- Name: `Rate limit per IP`
- If: `Request Path` · `starts with` · `/`
- Then: **Rate Limit** · Fixed window · **60 seconds** · **120 requests** · key **IP Address** · action **Too Many Requests (429)**

**Rule 2 — Block hacker scans** (bots probing for WordPress/PHP/.env files; this site has none)
- Name: `Block scanners`
- If **any** of (OR):
  - `Request Path` · `matches regex` · `\.(php|asp|aspx|jsp|cgi|env|git|sql|bak|ini|yml|yaml)$`
  - `Request Path` · `starts with` · `/wp-`
  - `Request Path` · `contains` · `/.git`
  - `Request Path` · `contains` · `phpmyadmin`
- Then: **Deny**

**Rule 3 — Block scrapers & SEO bots by User-Agent**
- Name: `Block bad bots`
- If: `User Agent` · `matches regex` ·
  ```
  AhrefsBot|SemrushBot|MJ12bot|DotBot|BLEXbot|PetalBot|Bytespider|DataForSeoBot|MegaIndex|serpstatbot|Barkrowler|SeekportBot|ZoominfoBot|python-requests|python-urllib|aiohttp|Scrapy|Go-http-client|libwww-perl|okhttp|curl/|Wget/
  ```
  (Vercel rejects the `(?i)` flag, so names are written in their exact case.)
- Then: **Deny**

> Real browsers pass the Bot Protection check automatically. Verified crawlers (Googlebot, Bingbot, link previews)
> are recognised by Vercel and allowed. Tested: scrapers, AI bots, `/wp-login.php`, `/.env` → **403 blocked**.

### 3. If you ever see a traffic spike
Firewall → **Attack Mode** → enable for 1/6/24 h. Every visitor gets a browser check; bots are blocked and
blocked requests don't count toward usage. Free on all plans.

### 4. Keep extras off (each has its own small free quota)
- **Speed Insights** and **Web Analytics**: leave disabled unless you need them.
- Project → Settings → **Git**: production deploys only from `main`. Pushing other branches creates preview
  deployments; that's fine, but avoid pushing dozens of throwaway branches.

### 5. Watch usage
Team → **Usage** shows each metric against its limit. Check it weekly for the first month after launch.
