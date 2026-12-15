# Agroho Society

Bilingual (`EN` / `বাংলা`) web platform for **Agroho Society**, a Dhaka-based multidisciplinary NGO working across grassroots healthcare, WASH, soft microfinance, and women-led circular enterprise.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + Lucide React
- **Fonts:** Plus Jakarta Sans (`en`) & Hind Siliguri (`bn`)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available Scripts

- `npm run dev` — Start the development server (`next dev --webpack`)
- `npm run build` — Build for production (`next build --webpack`)
- `npm run start` — Start the production server
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)

## Project Structure

- `src/app/` — App Router pages (`/`, `/about`, `/programs`, `/programs/[slug]`, `/publications`, `/faq`, `/contact`, `/donate`)
- `src/components/landing/` — Modular landing sections (`01_Hero.tsx` through `08_Footer.tsx`)
- `src/components/layout/` — Persistent `Navbar`, `Footer`, and `LanguageSwitcher`
- `src/components/donation/` — Multi-currency `ImpactCalculator`, `CurrencySelector`, and `CheckoutPanel`
- `src/components/modals/` — Multi-step `VolunteerPartnerModal`
- `src/content/` — Codebase-driven bilingual dictionaries (`locales/en.json`, `locales/bn.json`) and structured data (`programs.ts`, `publications.ts`, `faq.ts`)
- `src/lib/` — Multi-currency logic (`currency.ts`) and payment interfaces (`payments/pledgeService.ts`, `sslcommerzAdapter.ts`, `stripeAdapter.ts`)

## Key Features

- **Bilingual (`EN` | `বাংলা`):** Persisted client-side via `LanguageContext` with dedicated Bengali font pairing.
- **Multi-Currency Impact Calculator:** Supports `BDT`, `USD`, `EUR`, and `GBP` with `One-Time` and `Monthly` previews routed to `/donate`.
- **Dual-Mode Checkout Architecture:** Mode A (Bank Transfer & Bangladeshi MFS pledge flow) with Mode B gateway adapter interfaces ready for SSLCommerz and Stripe.
