# Agroho Society Web Platform Rules

## Organization & Domain
- **Organization:** Agroho Society (NGO), headquartered in Dhaka, Bangladesh.
- **Founder & CEO:** ATM Ridwanul Haque (`https://atmridwanulhaque.com`).
- **Core Thematic Pillars:**
  1. Mobile Hospitals & Community Health (`Programme`)
  2. WASH — Water, Sanitation & Hygiene (`Programme`)
  3. Soft Microfinance (`Pilot`)
  4. Women-Led Enterprise & Circularity (`Programme Design`)

## Development Workflow
- Build modularly, **one section at a time**, keeping each landing section isolated under `src/components/landing/` (`01_Hero.tsx` through `08_Footer.tsx`).
- Keep all copy, data, and translations codebase-driven inside `src/content/` (`locales/en.json`, `locales/bn.json`, `programs.ts`, `publications.ts`, `faq.ts`). Do not introduce an external CMS for v1.
- Preserve extensibility for future scope (`Interactive Bangladesh Impact Map` and `Transparency & Fund Allocation Visualizer`) without pre-building unrequested features.

## Bilingual & Typography Rules
- Every user-facing label, heading, navigation item, and content block must support both English (`en`) and Bangla (`bn` / `বাংলা`) via `LanguageContext`.
- Pair `Plus Jakarta Sans` (English) with `Hind Siliguri` (Bangla when `html[lang="bn"]` is active). Use `tabular-nums` for numbers and currency figures.
- Give Bengali display headings slightly looser line-height (`leading-[1.22]`) so matras and conjuncts never crowd.

## Multi-Currency & Payment Architecture
- Centralize `BDT`, `USD`, `EUR`, and `GBP` conversion rates and formatting in `src/lib/currency.ts`.
- Maintain the dual-mode checkout architecture in `src/lib/payments/`:
  - **Mode A (Default):** Bank transfer + Bangladeshi MFS (`bKash`, `Nagad`, `Rocket`) + pledge submission (`pledgeService.ts`).
  - **Mode B (Adapters):** Clean gateway interfaces (`sslcommerzAdapter.ts` for `BDT`, `stripeAdapter.ts` for `USD`/`EUR`/`GBP`).

## Technical & Styling Guardrails
- Stack: Next.js App Router, TypeScript (`strict`), Tailwind CSS v4, Lucide React icons.
- Never use `transition-all` / `transition: all`; name explicit CSS properties (`transition-colors`, `transition-transform`, `transition-opacity`) and honor `prefers-reduced-motion`.
- Avoid decorative eyebrow kickers, pill clutter, and nested card-in-card cages.
- Verify changes with `npm run typecheck` and `npm run build` (uses `next build --webpack`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
