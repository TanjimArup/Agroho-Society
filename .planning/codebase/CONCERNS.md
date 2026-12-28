# Codebase Concerns

**Analysis Date:** 2026-12-25

## Tech Debt

**Payment & Pledge Persistence:**
- Issue: `submitDonationPledge` in `src/lib/payments/pledgeService.ts` returns a synthetic `pledge_recorded` response without persisting to a database, sending confirmation emails, or notifying staff.
- Files: `src/lib/payments/pledgeService.ts`
- Impact: Donor pledge submissions are not stored or forwarded anywhere; donors receive a confirmation UI without any backend record.
- Fix approach: Add a Next.js Route Handler or Server Action backed by a database/email/CRM integration to persist pledges and send receipts.

**Placeholder Banking & MFS Details:**
- Issue: `BANK_AND_MFS_CHANNELS` in `src/lib/payments/pledgeService.ts` contains masked placeholder values (`"Partner Bank (To be finalized)"`, `"XXXX-XXXX-XXXX-XXXX"`, `"01XXX-XXXXXX"`).
- Files: `src/lib/payments/pledgeService.ts`
- Impact: Mode A manual bank transfer and MFS (bKash, Nagad, Rocket) instructions cannot be used for real donations until replaced with verified organization accounts.
- Fix approach: Replace placeholder strings with verified account details or load them from environment/config.

**Stubbed Payment Gateway Adapters:**
- Issue: `sslcommerzAdapter` and `stripeAdapter` only return `pending_gateway` mock responses and do not call SSLCommerz or Stripe APIs.
- Files: `src/lib/payments/sslcommerzAdapter.ts`, `src/lib/payments/stripeAdapter.ts`
- Impact: Mode B automated card/MFS checkout is non-functional.
- Fix approach: Implement server-side session creation, webhook signature verification, and redirect handling for SSLCommerz (`BDT`) and Stripe (`USD`/`EUR`/`GBP`).

**Hardcoded Currency Exchange Rates:**
- Issue: `src/lib/currency.ts` uses static conversion rates rather than live or configurable rates.
- Files: `src/lib/currency.ts`
- Impact: Displayed multi-currency equivalents (`BDT`, `USD`, `EUR`, `GBP`) can drift from actual exchange rates over time.
- Fix approach: Acceptable for v1 display estimates, but should be backed by a periodic rate fetch or admin-configurable rate table before live gateway billing.

## Known Bugs

None detected in static inspection; `npm run typecheck` and `npm run build` are the active verification gates.

## Security Considerations

**Client-Only Form Handling:**
- Risk: Donation pledge and contact forms lack server-side validation, rate limiting, and CSRF/bot protection because there is no backend submission endpoint yet.
- Files: `src/lib/payments/pledgeService.ts`, `src/app/contact/page.tsx`
- Current mitigation: Client-side form state only.
- Recommendations: When adding backend endpoints for pledges and contact inquiries, enforce schema validation, rate limiting, and bot protection.

## Performance Bottlenecks

None detected. The application is a static/SSR Next.js App Router site with codebase-driven content (`src/content/`).

## Fragile Areas

**Bilingual Parity (`en` vs `bn`):**
- Files: `src/content/locales/en.json`, `src/content/locales/bn.json`, `src/content/programs.ts`, `src/content/publications.ts`, `src/content/faq.ts`
- Why fragile: Adding a new key or content item in English without updating Bangla causes missing or fallback text, and Bengali display headings require `leading-[1.22]` to avoid matra/conjunct clipping.
- Safe modification: Update both `en.json` and `bn.json` together and verify both `en` and `bn` views.
- Test coverage: No automated key-parity check exists.

## Scaling Limits

Not applicable for v1 (codebase-driven content with no external CMS or database).

## Dependencies at Risk

**Cutting-Edge Major Versions:**
- Package: `next` (`^16.4.6`), `react` (`^19.3.1`), `typescript` (`^7.0.2`), `tailwindcss` (`^4.3.5`) in `package.json`
- Risk: Rapid major-version releases may introduce breaking changes in tooling or third-party library compatibility.
- Impact: Upgrades or adding new packages may require peer-dependency or config adjustments.
- Migration plan: Pin exact versions or test thoroughly with `npm run typecheck` and `npm run build` before upgrading.

## Missing Critical Features

**Automated Linting & Testing:**
- Problem: `package.json` has `typecheck` and `build` scripts, but no `lint` script (ESLint/Biome) and no test runner (Vitest/Jest/Playwright).
- Blocks: Automated regression testing for currency conversion, payment adapter contracts, and bilingual dictionary parity.

## Test Coverage Gaps

**Entire Application:**
- What's not tested: No `*.test.*` or `*.spec.*` files exist in the repository.
- Files: `src/lib/currency.ts`, `src/lib/payments/`, `src/content/locales/`
- Risk: Regressions in currency formatting, payment adapter interfaces, or missing translation keys can go unnoticed.
- Priority: Medium (add unit tests for `currency.ts`, `pledgeService.ts`, and locale key parity).

---

*Concerns audit: 2026-12-25*
