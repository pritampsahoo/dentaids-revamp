# AI Collaboration & Engineering Log (`AI_LOG.md`)

**Project:** Global Dent Aids Pvt. Ltd. (`dentaids.com`) — B2B OEM Concept Redesign  
**Author:** Pritam Priyambad Sahoo  
**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Lucide Icons, `d3-geo` + `topojson-client`, Vercel  

---

## 1. AI Tools Used & Role Division

* **Google Gemini (Primary AI Collaborator):** Used for initial site audit synthesis, information architecture planning, Next.js/TypeScript component scaffolding, Tailwind CSS styling, interactive 3D/flat export map engineering, deterministic chatbot logic (`DentAI`), and Lighthouse performance debugging.
* **Human Engineering & Verification (Author):** Conducted manual content extraction from `dentaids.com`, verified all 26 export markets from the original map, captured leader portraits, audited mobile/desktop responsiveness, caught performance and UX regressions, verified Dun & Bradstreet D-U-N-S® profile (`65-021-4190`), and executed final Lighthouse/Incognito QA.

---

## 2. Key Prompts & Iterative Workflow

1. **Fact-Locked Architecture:** Instructed AI to build a 7-page B2B OEM site (`/`, `/about`, `/manufacturing`, `/products`, `/sustainability`, `/contact`, `/careers`) strictly locked to verified public facts from `dentaids.com`, explicitly marking unverified items (ISO/FDA/CE codes, MOQs, pricing, open roles) as `[to be confirmed]`.
2. **Interactive Export Footprint:** Prompted AI to replace the static export map image with an interactive 3D orthographic globe and flat Natural Earth map highlighting all 26 verified markets across North America, Europe, Asia, and Oceania, wired to `/contact?market=...`.
3. **Custom Fact-Locked Assistant (`DentAI`):** Pivoted from a third-party webchat widget to a native, zero-API Next.js assistant (`DentAI`) to eliminate hallucination risk, external script bloat, and API quota failures.
4. **B2B UX & Trust Upgrades:** Replaced the original homepage's static QR code with an interactive **D-U-N-S® Verified Supplier Passport** (1-click copy ID `65-021-4190` + live Dun & Bradstreet verification link), added an OEM Technical Datasheet on `/manufacturing`, and separated broken legal links into `/privacy-policy` and `/terms-of-use`.

---

## 3. Real AI Failures Caught & How I Fixed Them

### Failure 1: Unthrottled 60fps Globe Animation Spiking CPU & Fan Noise
* **What Went Wrong:** The AI's first version of `GlobalFootprintMap.tsx` ran an infinite `requestAnimationFrame` loop calling React `setRotation()` 60 times per second, re-rendering ~177 SVG country polygons continuously even when idle. During local testing, this pinned CPU usage, triggered loud laptop fan noise, and slowed page rendering.
* **Fix:** Refactored the globe to **on-demand animation** (`0%` idle CPU) that smoothly flies to clicked countries/regions, supports pointer drag-to-spin, and gates optional auto-spin behind a throttled ~20fps toggle paired with an `IntersectionObserver` that pauses rotation off-screen.

### Failure 2: Below-the-Fold Map Hydrating on Initial Load (680 ms Mobile TBT)
* **What Went Wrong:** Initial Mobile Lighthouse scored **82 Performance** despite green FCP (`1.3 s`) and LCP (`1.8 s`), because static imports of `world-atlas/countries-110m.json` and `d3-geo` blocked the main thread for **680 ms** during initial page hydration.
* **Fix:** Created `LazyGlobalFootprintMap.tsx` using `next/dynamic` (`ssr: false`) and an `IntersectionObserver` (`rootMargin: "300px"`), deferring map parsing until the user scrolls toward it and cutting mobile Total Blocking Time dramatically.

### Failure 3: DentAI Redundant Navigation & Sample Query Misrouting
* **What Went Wrong:** Two UX defects appeared in early DentAI builds: (1) an in-chat navigation menu duplicated the sticky header navigation, adding clutter; (2) asking *"how can I get a sample?"* matched the generic `Products` regex before `Contact/RFQ`, returning product copy without a direct link to the sample request page.
* **Fix:** Removed the redundant navigation tab, reordered intent matching so sample/RFQ queries trigger first with a dedicated `/contact` CTA button, and added a dismissible 2-second discovery pop-up (`sessionStorage`-backed) so new visitors know DentAI is available.

### Failure 4: Avoiding Over-Designed UI & Hallucinated Legal/Certification Copy
* **What Went Wrong:** An experimental glassmorphism + slider UI pass added unnecessary visual noise for a clinical medical/oral-care OEM brand. Separately, `dentaids.com` displayed unlabeled certification badges and pointed both "Terms of Use" and "Privacy Policy" links to the same Privacy Policy page.
* **Fix:** Reverted the glassmorphism pass in favor of a crisp clinical B2B aesthetic (`Plus Jakarta Sans` + `Inter`, active nav indicators, `tabular-nums`, and an OEM spec table). Refused to fabricate ISO numbers or binding Terms of Use boilerplate—publishing the verified Privacy Policy at `/privacy-policy` and a transparent `[to be confirmed by legal counsel]` notice at `/terms-of-use`.

---

## 4. Verification Summary
* **Zero Hallucinations:** All capacity (`1,500,000/day`), machinery (`Zahoransky, Germany`), facility (`3 Noida SEZ Phase II plants`), sustainability (`30% solar`, `99% eco birch brush`, `FSC™`), and export (`26 markets`) claims trace directly to `dentaids.com`.
* **Search Engine Safety:** `<meta name="robots" content="noindex, nofollow">` active across all routes, plus a visible concept redesign disclaimer in the global footer.
