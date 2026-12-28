# Technology Stack

**Analysis Date:** 2026-12-25

## Languages

**Primary:**
- TypeScript `^7.0.2` - Application code, components, content data, and payment/currency utilities (`src/`, `next.config.ts`)

**Secondary:**
- CSS (Tailwind CSS v4) - Styling via `@tailwindcss/postcss` (`postcss.config.mjs`)
- JSON - Bilingual localization dictionaries (`src/content/locales/en.json`, `src/content/locales/bn.json`)

## Runtime

**Environment:**
- Node.js `v24.17.0` (local) / Node.js `22` (GitHub Actions CI in `.github/workflows/deploy.yml`)
- Browser runtime only in production (`output: "export"` static site in `next.config.ts`)

**Package Manager:**
- npm `11.13.0`
- Lockfile: `package-lock.json` (present)

## Frameworks

**Core:**
- Next.js `^16.4.6` - App Router with static export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`) in `next.config.ts`
- React `^19.3.1` & React DOM `^19.3.1` - UI rendering

**Testing:**
- Not detected (no test runner or test scripts in `package.json`)

**Build/Dev:**
- Webpack via `next dev --webpack` and `next build --webpack` (`package.json`)
- TypeScript `tsc --noEmit` via `npm run typecheck` (`package.json`)
- Tailwind CSS `^4.3.5` with `@tailwindcss/postcss` `^4.3.5` (`postcss.config.mjs`)

## Key Dependencies

**Critical:**
- `lucide-react` `^1.86.0` - Iconography across landing sections and pages
- `motion` `^15.0.3` - UI animations and transitions

**Infrastructure:**
- `@types/node` `^26.6.11`, `@types/react` `^19.3.3`, `@types/react-dom` `^19.3.0` - TypeScript type definitions

## Configuration

**Environment:**
- No `.env` files detected
- GitHub Actions environment variables (`GITHUB_ACTIONS`, `GITHUB_REPOSITORY`) read in `next.config.ts` to set `basePath`, `assetPrefix`, and `NEXT_PUBLIC_BASE_PATH`

**Build:**
- `next.config.ts` - Static export configuration (`output: "export"`), GitHub Pages base path handling
- `tsconfig.json` - `strict: true`, `target: "ES2017"`, `moduleResolution: "bundler"`, `@/*` path alias mapped to `./src/*`
- `postcss.config.mjs` - `@tailwindcss/postcss` plugin

## Platform Requirements

**Development:**
- Node.js (v22+ / v24.17.0) and npm
- Commands: `npm run dev`, `npm run typecheck`, `npm run build`

**Production:**
- Static hosting on GitHub Pages (`./out` artifact deployed via `.github/workflows/deploy.yml`)

---

*Stack analysis: 2026-12-25*
