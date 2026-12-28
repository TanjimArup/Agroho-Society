# External Integrations

**Analysis Date:** 2026-12-25

## APIs & External Services

**Payment Gateways (Mode B — Stubbed Adapters):**
- **SSLCommerz** - Domestic `BDT` donations (cards, bKash, Nagad, Rocket)
  - SDK/Client: Custom adapter interface in `src/lib/payments/sslcommerzAdapter.ts` (`sslcommerzAdapter`, currently returns `pending_gateway` stub)
  - Auth: Not configured yet
- **Stripe** - International card donations (`USD`, `EUR`, `GBP`)
  - SDK/Client: Custom adapter interface in `src/lib/payments/stripeAdapter.ts` (`stripeAdapter`, currently returns `pending_gateway` stub)
  - Auth: Not configured yet

**Manual Donation Channels (Mode A — Default):**
- Bank transfer and Bangladeshi MFS (`bKash`, `Nagad`, `Rocket`) pledge recording in `src/lib/payments/pledgeService.ts` (`submitDonationPledge`, client-side stub returning `pledge_recorded`)

## Data Storage

**Databases:**
- None (all copy, programs, publications, and FAQs are codebase-driven in `src/content/`)

**File Storage:**
- Local static assets in `public/`

**Caching:**
- None

## Authentication & Identity

**Auth Provider:**
- None (public static site)

## Monitoring & Observability

**Error Tracking:**
- None

**Logs:**
- Standard browser/build console only

## CI/CD & Deployment

**Hosting:**
- GitHub Pages (static export from `./out`)

**CI Pipeline:**
- GitHub Actions (`.github/workflows/deploy.yml`)
  - Triggers on `push` to `main` and `workflow_dispatch`
  - Runs `npm ci`, `npm run build` on Node `22`, uploads `./out` via `actions/upload-pages-artifact@v3`, and deploys via `actions/deploy-pages@v4`

## Environment Configuration

**Required env vars:**
- `GITHUB_ACTIONS` (set automatically in GitHub Actions)
- `GITHUB_REPOSITORY` (set automatically in GitHub Actions; defaults to `Agroho-Society` in `next.config.ts`)
- `NEXT_PUBLIC_BASE_PATH` (derived in `next.config.ts` from `basePath`)

**Secrets location:**
- No `.env` files or runtime secrets detected

## Webhooks & Callbacks

**Incoming:**
- None

**Outgoing:**
- None

---

*Integration audit: 2026-12-25*
