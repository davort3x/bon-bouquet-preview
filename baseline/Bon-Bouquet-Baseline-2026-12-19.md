# Bon Bouquet Café — Phase 0 Baseline Audit, App Discovery & TETT Loyalty Core Architecture
**Date:** December 19, 2026 | **Prepared by:** TETT.digital | **Status:** Private Concept & Baseline Archive

---

## 1. Executive Summary — Live Site Audit (`cafebonbouquet.com`)
Audited live in read-only mode on Desktop (`1440×900`) and Mobile (`390×844`) on Dec 19, 2026.

- **Current Platform:** Wix (`Wix.com Website Builder`, `static.wixstatic.com`, `engage.wixapps.net` Wix Chat).
- **Existing "App" Discovery (Mystery Solved):**
  - Public App Store / Google Play search shows **no dedicated branded Bon Bouquet native app**.
  - HTML `<head>` inspection of `cafebonbouquet.com` reveals Wix's native mobile container banner stylesheet: `https://static.parastorage.com/unpkg-semver/mobile-app-invite-banner/mobile-app-invite-banner.css` (**Spaces by Wix**), triggered on mobile OS user-agents.
  - **Strategic opportunity:** Instead of asking Miami Beach guests to download a generic Wix container app, Bon Bouquet can launch a cohesive **Bon Bouquet Digital Experience** (Flagship Website + installable Mobile-First Premium App PWA → native iOS/Android path).

### Critical Live Conversion & SEO Defects Observed
1. **Broken Primary Hero CTA:** `"Visit us now"` links to `/reservations` (stale broken Wix page with infinite spinner, placeholder asset `"REPLACE THIS SCREEN1111aa21117111111111121.png"`, wrong phone `(307) 413-1755`, and wrong hours) instead of `/reserve`.
2. **Unusable Mobile Reservations (`/reserve` at `390×844`):** Both OpenTable iframes render side-by-side compressed to `74px` and `72px` wide.
3. **Zero Above-the-Fold Mobile CTA:** On mobile (`390×844`), `"Visit us now"` is buried at `y=1236px`.
4. **Illegible Non-HTML Menu (`/menu`):** Menu is 4 static PNG images (`1425px` wide) scaled down to `375px` on mobile — zero indexable HTML text, zero search/filtering, zero screen-reader accessibility.
5. **Unfinished Location Slugs & Broken Footer Links:**
   - Mid Beach URL is `/blank-1`; South Beach URL is `/blank-2` (still displaying `"Coming Soon"` graphic).
   - Footer email `hello@bbcafemiami.com` and phone `(` link to **`http://squarespace.com/`**.
   - Footer TikTok icon links to **`https://www.tiktok.com/@wix`**.
   - Desktop header `Search` icon overlaps `Log In`; sticky Wix Chat button occludes footer icons, OpenTable submit button, and Steak Panini price.

---

## 2. Verified Brand Facts & Locations (Dec 2026)
- **Brand Heritage:** Rooted in over two decades of Turkish family bakery & patisserie tradition blended with French café culture in Miami Beach.
- **Photo Latte Service:** **Verified real** on `/menu` Page 3 (`*print anything on your coffee: $2`, `*printed coffees are non-refundable`).
- **Mid Beach (Faena District):** `3865 Indian Creek Dr, Miami Beach, FL 33140` | `(305) 918-1619` | Daily `7:00 AM – 5:00 PM` | Google: **4.9★ (9,661 reviews)** *(Note: GBP listing currently shows a hours discrepancy — flag for owner fix!)* | Resy & OpenTable.
- **South Beach (Upsun Hotel):** `803 5th St, Miami Beach, FL 33139` | `(786) 228-4244` | Daily `7:00 AM – 5:00 PM` | Google: **4.9★ (2,225 reviews)** | OpenTable.
- **Verified Public PageSpeed Insights Baseline (`https://www.cafebonbouquet.com/`, Dec 20, 2026, Lighthouse 13.8.0 via `pagespeed.web.dev`):**
  - **Mobile:** Performance **66** | Accessibility **93** | Best Practices **73** | SEO **100** | FCP `2.7 s` | LCP `4.1 s` | TBT `560 ms` | CLS `0.057` | Speed Index `3.6 s` | Total Payload `4,574 KiB`.
  - **Desktop:** Performance **70** | Accessibility **93** | Best Practices **73** | SEO **100** | FCP `0.6 s` | LCP `1.1 s` | TBT `850 ms` | CLS `0.009` | Speed Index `1.1 s`.
  - **Top Bottlenecks:** `740 KiB` unused JS (Wix Chat/Firebase/FormViewer/Session-Replays), `4.2 s` main-thread work, and `mobile-app-invite-banner.css` (Spaces by Wix) render-blocking for `750 ms`!

---

## 3. International Hospitality Web & App Benchmarks (Key Takeaways)
1. **Blue Bottle Coffee (`bluebottlecoffee.com/membership`):** Clean location-first pickup estimates, frictionless reorder of habitual morning drink, tactile minimal typography.
2. **Blank Street (`blankstreet.com`):** Ultra-fast 2-tap mobile ordering, playful seasonal perks, clear pickup countdowns, strong neighborhood identity.
3. **Starbucks App:** Industry gold standard for progressive loyalty visual progress, digital gift card personalization, and seamless modifier sheets.
4. **Four Seasons Mobile App:** Quiet luxury hospitality tone — zero clutter, concierge-level clarity, warm neutral surfaces, guest preference memory.

---

## 4. Photography Shot List for Mark Rollins (Before Production Launch)
*(Current concept uses clearly labeled AI editorial placeholders matching the Paris-meets-Miami art direction.)*
1. Hero sunlit table flat-lay / 3/4 shot (croissant, French toast, Rose Latte, iced matcha).
2. Macro hero shots: **Crepe Deluxe**, **Eggs Benedict Royale**, **From Paris With Love**, **New Orleans Beignets**.
3. Clean overhead blank latte foam cup on Bon Bouquet ceramic saucer (for live Photo Latte Studio).
4. Vertical & landscape sunlit interior + exterior storefront shots of **both** Mid Beach (Indian Creek) and South Beach (Upsun Hotel).
5. Original vector logo files, brand guidelines, confirmed seasonal menu prices, and private events / Upsun rooftop details.

---

## 5. Roadmap: Native iOS / Android & TETT Loyalty Core (ADR-01 Hypothesis)
- **Shared Data Layer:** Both the Flagship Website (`/site/`) and Bon Bouquet Premium App (`/app/`) consume a single verified catalog (`data/bon-bouquet-data.js`).
- **Native Packaging Path (Phase 4+):** Wrap the PWA shell via **Capacitor** (or native Swift/Kotlin) once POS integration (Square / Toast), Apple/Google Pay, and push notifications are approved.
- **TETT Loyalty Core (Future Productization after 2nd validated client):**
  - Server-authoritative append-only rewards ledger (idempotent earn/redeem, expiry, reversal).
  - Multi-tenant brand theme & location adapter (`Site + PWA + Wallet Pass`).
  - POS webhook & order-ahead adapter (Square / Toast / Clover).
  - Anti-fraud & gift-card accounting guardrails (zero client-trusted balances).
