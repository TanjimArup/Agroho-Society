# Testing Patterns

**Analysis Date:** 2026-12-25

## Test Framework

**Runner:**
- Not configured (no `jest.config.*`, `vitest.config.*`, Playwright, or Cypress detected in `package.json` or repository root)

**Assertion Library:**
- Not applicable

**Run Commands:**
```bash
npm run typecheck      # TypeScript strict type-checking (tsc --noEmit)
npm run build          # Production build verification (next build --webpack)
```

## Test File Organization

**Location:**
- No `*.test.*` or `*.spec.*` files exist in the repository

**Naming:**
- Not applicable

**Structure:**
```text
Not applicable (no test suite present)
```

## Test Structure

**Suite Organization:**
- Not applicable

**Patterns:**
- Verification currently relies on static type-checking (`npm run typecheck`) and production bundling (`npm run build`)

## Mocking

**Framework:** Not applicable

**Patterns:**
- Not applicable

**What to Mock:**
- Not applicable

**What NOT to Mock:**
- Not applicable

## Fixtures and Factories

**Test Data:**
- Static content and placeholder data live in `src/content/` (`locales/en.json`, `locales/bn.json`, `programs.ts`, `publications.ts`, `faq.ts`) and `src/lib/payments/pledgeService.ts` (`BANK_AND_MFS_CHANNELS`)

**Location:**
- `src/content/`

## Coverage

**Requirements:** None enforced

**View Coverage:**
- Not applicable

## Test Types

**Unit Tests:**
- Not configured

**Integration Tests:**
- Not configured

**E2E Tests:**
- Not configured

## Common Patterns

**Async Testing:**
- Not applicable

**Error Testing:**
- Not applicable

---

*Testing analysis: 2026-12-25*
