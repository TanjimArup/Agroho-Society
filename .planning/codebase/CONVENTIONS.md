# Coding Conventions

**Analysis Date:** 2026-12-25

## Naming Patterns

**Files:**
- React components: `PascalCase.tsx` (`src/components/layout/Navbar.tsx`, `src/components/modals/VolunteerPartnerModal.tsx`)
- Landing section components: numbered `NN_SectionName.tsx` under `src/components/landing/` (`01_Hero.tsx` through `08_Footer.tsx`)
- Next.js App Router pages/layouts: lowercase (`src/app/layout.tsx`, `src/app/page.tsx`)
- Utility/service/content modules: `camelCase.ts` (`src/lib/currency.ts`, `src/lib/payments/pledgeService.ts`)
- Locale JSON files: ISO code lowercase (`src/content/locales/en.json`, `src/content/locales/bn.json`)

**Functions:**
- Use `camelCase` for utility, helper, and service functions (`toBdt`, `fromBdt`, `formatCurrency`, `submitDonationPledge`)
- Use `PascalCase` for React components (`HeroSection`, `RootLayout`) and Context providers (`LanguageProvider`, `ModalProvider`)
- Use `use` prefix for React hooks (`useLanguage`, `useReducedMotion`)

**Variables & Constants:**
- Use `camelCase` for local variables, props, and state
- Use `UPPER_SNAKE_CASE` for module-level constant lookup tables/configs (`CURRENCIES`, `BANK_AND_MFS_CHANNELS`)

**Types & Interfaces:**
- Use `PascalCase` for `type` and `interface` declarations (`CurrencyCode`, `CurrencyConfig`, `DonationPledgeInput`, `PledgeChannel`)
- Prefer `interface` for object shapes and `type` for union types

## Code Style

**Formatting:**
- No Prettier config (`.prettierrc*`) or Biome config detected
- Double quotes (`"..."`) for strings and imports
- 2-space indentation
- Semicolons required
- Trailing commas in multi-line objects, arrays, and parameter lists

**Linting & Typechecking:**
- No ESLint config (`.eslintrc*`, `eslint.config.*`) detected
- TypeScript `strict: true` enforced via `tsconfig.json` (`npm run typecheck` runs `tsc --noEmit`)
- Target: `ES2017`, `moduleResolution: "bundler"`, `jsx: "react-jsx"`

**Styling & Motion Guardrails:**
- Use Tailwind CSS v4 with explicit transition properties (`transition-colors`, `transition-transform`, `transition-opacity`); never use `transition-all` / `transition: all`
- Respect `prefers-reduced-motion` via `useReducedMotion()` from `motion/react` (see `src/components/landing/01_Hero.tsx`)
- Use `tabular-nums` for numbers and currency figures
- Apply `leading-[1.22]` on Bengali display headings (`html[lang="bn"]`)

## Import Organization

**Order:**
1. `"use client";` directive (when client component)
2. External packages (`react`, `next/link`, `lucide-react`, `motion/react`)
3. Internal `@/` path-aliased imports (`@/context/LanguageContext`, `@/lib/assets`)
4. Relative imports (`./globals.css`, `../currency`, `./types`)

**Path Aliases:**
- `@/*` maps to `./src/*` (configured in `tsconfig.json`)
- Use `import type { ... }` for type-only imports (`import type { CurrencyCode } from "../currency"`)

## Error Handling

**Patterns:**
- Defensive guards with early returns for invalid inputs (`if (rate <= 0) return amount;` in `src/lib/currency.ts`)
- Inline `try { ... } catch (e) {}` for browser-only storage/DOM access (e.g., `localStorage` theme script in `src/app/layout.tsx`)

## Logging

**Framework:** None configured (`console` only if needed; no structured logger)

## Comments

**When to Comment:**
- Document non-obvious domain assumptions or placeholder data (e.g., `/** Placeholder field impact ratios; update unit costs once verified programme figures are provided. */` in `src/lib/currency.ts`)

**JSDoc/TSDoc:**
- Used selectively on exported config fields and helper functions (`/** Units of currency per 1 BDT (configurable reference rate). */`)

## Function Design

**Size:** Keep functions small and single-purpose (e.g., `toBdt`, `fromBdt`, `formatCurrency` in `src/lib/currency.ts`)

**Parameters:** Use typed parameter objects (`DonationPledgeInput`) for multi-field operations

**Return Values:** Explicit return types on exported functions (`Promise<PaymentIntentResult>`, `number`, `string`)

## Module Design

**Exports:**
- Named exports for components, utilities, types, and constants (`export function HeroSection()`, `export const CURRENCIES`)
- Default exports reserved for Next.js App Router conventions (`export default function RootLayout` in `src/app/layout.tsx`)

**Barrel Files:** Not used; import directly from specific module paths

---

*Convention analysis: 2026-12-25*
