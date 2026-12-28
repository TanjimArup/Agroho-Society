<!-- refreshed: 2026-12-25 -->
# Architecture

**Analysis Date:** 2026-12-25

## System Overview

```text
┌─────────────────────────────────────────────────────────────┐
│                   Next.js App Router (Static)               │
├──────────────────┬──────────────────┬───────────────────────┤
│   Landing Page   │   Inner Pages    │   Program Details     │
│ `src/app/page.tsx`│ `src/app/*/page.tsx`│ `src/app/programs/[slug]/page.tsx` │
└────────┬─────────┴────────┬─────────┴──────────┬────────────┘
         │                  │                     │
         ▼                  ▼                     ▼
┌─────────────────────────────────────────────────────────────┐
│              Modular UI & Section Components                │
│  `src/components/landing/*`, `layout/*`, `donation/*`, `ui/*` │
└────────┬────────────────────────────────────────┬───────────┘
         │                                        │
         ▼                                        ▼
┌─────────────────────────────┐      ┌────────────────────────┐
│   Client Contexts           │      │  Static Content & Lib  │
│  `src/context/LanguageContext.tsx` │  `src/content/*`       │
│  `src/context/ModalContext.tsx`    │  `src/lib/*`           │
└─────────────────────────────┘      └────────────────────────┘
```

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| Root Layout | Global shell, theme init script, fonts, providers, navbar/footer | `src/app/layout.tsx` |
| Home Page | Composes numbered landing sections and impact map | `src/app/page.tsx` |
| Language Context | Bilingual (`en`/`bn`) state, `localStorage` persistence, `html[lang]` sync | `src/context/LanguageContext.tsx` |
| Modal Context | Global state for `VolunteerPartnerModal` open/close | `src/context/ModalContext.tsx` |
| Landing Sections | Isolated, numbered homepage sections (`01_Hero.tsx`–`08_Footer.tsx`) | `src/components/landing/` |
| Donation & Checkout | Multi-currency impact calculator, currency selector, dual-mode checkout | `src/components/donation/` |
| Content Store | Bilingual JSON dictionaries and typed domain data (`programs`, `publications`, `faq`) | `src/content/` |
| Payment & Currency Lib | `BDT`/`USD`/`EUR`/`GBP` conversion, pledge service, gateway adapters | `src/lib/currency.ts`, `src/lib/payments/` |

## Pattern Overview

**Overall:** Static-exported (`output: "export"`) Next.js App Router SPA with client-side bilingual state and modular section composition.

**Key Characteristics:**
- **Static Site Generation (SSG):** Configured with `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }` in `next.config.ts` for GitHub Pages deployment (`out/`).
- **Codebase-Driven Content:** All copy, translations (`en.json`, `bn.json`), and structured data (`programs.ts`, `publications.ts`, `faq.ts`) live in `src/content/` with zero external CMS dependencies.
- **Section-Isolated Landing:** Homepage sections are decoupled into `src/components/landing/01_Hero.tsx` through `08_Footer.tsx` and assembled in `src/app/page.tsx`.
- **Dual-Mode Payment Architecture:** `src/lib/payments/` separates Mode A (local bank/MFS pledge submission via `pledgeService.ts`) from Mode B (gateway adapters `sslcommerzAdapter.ts` and `stripeAdapter.ts`).

## Layers

**Routing & Pages (`src/app/`):**
- Purpose: Define static routes, metadata, and page-level composition.
- Location: `src/app/`
- Contains: `layout.tsx`, `page.tsx`, `loading.tsx`, and route directories (`about/`, `contact/`, `donate/`, `faq/`, `programs/`, `programs/[slug]/`, `publications/`).
- Depends on: `src/components/`, `src/context/`, `src/lib/assets.ts`.

**Presentation & Sections (`src/components/`):**
- Purpose: Render UI primitives, layout chrome, modals, interactive maps, donation flows, and landing sections.
- Location: `src/components/`
- Contains: `landing/`, `layout/`, `donation/`, `impact/`, `modals/`, `programs/`, `publications/`, `ui/`.
- Depends on: `src/context/`, `src/content/`, `src/lib/`.

**State & Context (`src/context/`):**
- Purpose: Provide client-side reactive state for localization and global modals.
- Location: `src/context/`
- Contains: `LanguageContext.tsx`, `ModalContext.tsx`.
- Depends on: `src/content/locales/en.json`, `src/content/locales/bn.json`.

**Domain Data & Utilities (`src/content/`, `src/lib/`):**
- Purpose: Store typed static datasets and encapsulate currency formatting, asset path resolution, and payment adapters.
- Location: `src/content/`, `src/lib/`
- Contains: `programs.ts`, `publications.ts`, `faq.ts`, `locales/*.json`, `assets.ts`, `currency.ts`, `payments/*`.

## Data Flow

### Bilingual Rendering Flow

1. `LanguageProvider` (`src/context/LanguageContext.tsx`) initializes `locale` to `"en"` and hydrates from `localStorage` (`agroho_locale`) on mount.
2. Updating `locale` sets `document.documentElement.lang` (`en` or `bn`) and persists to `localStorage`.
3. Components call `useLanguage()` to read `t` (typed dictionary from `en.json` or `bn.json`) and `locale`.

### Donation & Pledge Flow

1. User selects currency (`BDT`, `USD`, `EUR`, `GBP`) in `src/components/donation/CurrencySelector.tsx` using helpers from `src/lib/currency.ts`.
2. `src/components/donation/ImpactCalculator.tsx` and `CheckoutPanel.tsx` compute converted amounts and present Mode A (Bank/MFS + `pledgeService.ts`) or Mode B (`sslcommerzAdapter.ts` / `stripeAdapter.ts`).

**State Management:**
- Theme (`dark` class on `<html>`) is initialized synchronously via an inline `<script>` in `src/app/layout.tsx` reading `localStorage.getItem('agroho-theme')` and toggled by `src/components/layout/ThemeToggle.tsx`.
- Language and modal state are managed via React Context (`LanguageProvider`, `ModalProvider`) wrapping the application in `src/app/layout.tsx`.

## Entry Points

**Application Shell:**
- Location: `src/app/layout.tsx`
- Triggers: Every route render.
- Responsibilities: Loads Google Fonts (`Hind Siliguri`, `Open Sans`), injects theme-init script, wraps children in `LanguageProvider` and `ModalProvider`, and renders `PageLoader`, `CurtainDoorTransition`, `Navbar`, `Footer`, and `VolunteerPartnerModal`.

**Landing Page:**
- Location: `src/app/page.tsx`
- Triggers: `/` route.
- Responsibilities: Renders `01_Hero`, `02_ImpactMetrics`, `BangladeshImpactMap`, `03_AboutFounder`, `04_FeaturedPrograms`, `06_PublicationsPreview`, and `07_FaqAndGetInvolved`.

## Architectural Constraints

- **Static Export:** `next.config.ts` sets `output: "export"`, so server-side runtime features (API routes, SSR, dynamic `headers()`/`cookies()`, Next.js Image Optimization) are disabled.
- **GitHub Pages Base Path:** `next.config.ts` injects `NEXT_PUBLIC_BASE_PATH` when `GITHUB_ACTIONS === "true"`; static asset references must use `assetPath()` from `src/lib/assets.ts`.
- **Client-Side Hydration:** `LanguageContext` defaults to `"en"` on initial render and reads `localStorage` in `useEffect` to avoid hydration mismatches.

## Anti-Patterns

### Hardcoded Asset Paths

**What happens:** Using raw `/images/...` paths instead of `assetPath("/images/...")`.
**Why it's wrong:** Breaks asset loading when deployed to a GitHub Pages subpath (`basePath`).
**Do this instead:** Always wrap public asset paths with `assetPath()` from `src/lib/assets.ts`.

### Inline Copy Outside `src/content/`

**What happens:** Hardcoding user-facing strings directly in JSX components.
**Why it's wrong:** Bypasses bilingual (`en`/`bn`) switching via `LanguageContext`.
**Do this instead:** Add keys to both `src/content/locales/en.json` and `src/content/locales/bn.json` and read them via `useLanguage().t`.

## Error Handling

**Strategy:** Defensive client-side fallbacks.
**Patterns:**
- `localStorage` reads/writes in `LanguageContext.tsx` and `layout.tsx` are wrapped in `try/catch` blocks to handle restricted storage environments.
- Context hooks (`useLanguage`, `useModal`) throw explicit errors if invoked outside their respective providers.

## Cross-Cutting Concerns

**Localization:** Handled globally via `LanguageContext` (`en` / `bn`) and `html[lang="bn"]` CSS font-switching.
**Theming:** Handled via `dark` class on `<html>` with `suppressHydrationWarning` in `src/app/layout.tsx`.
**Animations:** `ScrollReveal.tsx`, `PageLoader.tsx`, and `CurtainDoorTransition.tsx` coordinate page transitions and scroll-triggered reveals.

---

*Architecture analysis: 2026-12-25*
