---
name: agroho-section-builder
description: >-
  Use this skill when building or updating a specific section or inner page of the
  Agroho Society NGO platform so bilingual dictionaries, modular landing files,
  multi-currency helpers, and visual standards stay consistent.
---

# Agroho Section Builder

Follow this workflow whenever implementing or populating a section of the Agroho Society website:

1. **Locate the target module**:
   - Landing sections live in `src/components/landing/01_Hero.tsx` through `08_Footer.tsx`.
   - Inner pages live under `src/app/` (`/about`, `/programs`, `/programs/[slug]`, `/publications`, `/faq`, `/contact`, `/donate`).
2. **Update bilingual content synchronously**:
   - Add or update matching keys in both [en.json](../../../src/content/locales/en.json) and [bn.json](../../../src/content/locales/bn.json), or typed bilingual records in `src/content/*.ts`.
   - Never hardcode English-only UI copy inside components.
3. **Preserve visual & layout discipline**:
   - Use CSS tokens from `src/app/globals.css` (`--surface-primary`, `--surface-secondary`, `--text-primary`, `--text-muted`, `--accent`, `--border`).
   - Keep desktop navbar single-line, maintain `tabular-nums` for metrics and currency values, and avoid `transition-all` or nested bordered card cages.
   - Ensure Bengali display typography uses adequate line-height (`leading-[1.22]`).
4. **Verify**:
   - Run `npm run typecheck` and `npm run build` after changes.
   - Visually inspect desktop (`1440x900`) and mobile (`390x844`) layouts in both `EN` and `বাংলা` modes when UI changes are made.
