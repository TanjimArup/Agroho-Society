# Stakeholder Information Requirements — Agroho Society Platform

> Context document listing all verified placeholder/pending data in the codebase that requires confirmation or content from Agroho Society stakeholders before launch.

---

## 1. Organization, Office & Legal Credentials
- **Dhaka Office Full Address & Map/Directions**
  - Currently: `"Dhaka, Bangladesh"` and `"Dhaka office map & directions area"`
  - Needed: Street address, area/thana, postal code, and optional Google Maps link or embed coordinates.
  - Files: `src/content/locales/en.json`, `src/content/locales/bn.json`, `src/app/contact/page.tsx`, `src/components/layout/Footer.tsx`
- **Official Contact Channels**
  - Currently: `contact@agrohosociety.org` (verify if active) and `+880 1XXX-XXXXXX`
  - Needed: Official email address(es) (general, press, donations), active phone/WhatsApp number, and office hours.
  - Files: `src/content/locales/en.json`, `src/content/locales/bn.json`
- **NGO Registration & Legal Details**
  - Currently: `"NGO Registration & Legal Details"`
  - Needed: Official registration body & number (e.g., Social Services / NGOAB / Joint Stock), tax-exemption status (if applicable), and any governance/audit documents for download.
  - Files: `src/content/locales/en.json`, `src/content/locales/bn.json`, `src/app/about/page.tsx`

---

## 2. Impact Metrics & Field Baseline
- **Verified Baseline Numbers (`02_ImpactMetrics.tsx`)**
  - Currently:
    - Communities reached: `"Dhaka"`
    - Mobile clinic visits: `"Pending"`
    - RMG workers supported: `"Pending"`
    - Core programmes: `"4"`
  - Needed: Verified figures (or approved qualitative baseline labels) for communities/clusters reached, mobile clinic visits conducted, and RMG/textile workers supported.
  - Files: `src/content/locales/en.json`, `src/content/locales/bn.json`, `src/components/landing/02_ImpactMetrics.tsx`

---

## 3. About, Leadership & Governance
- **Organization Origin Story & Milestones**
  - Currently: Placeholder narrative in `pages.about.storyPlaceholder`
  - Needed: Founding story, year established, problem statement, and key milestones (EN + BN).
  - Files: `src/content/locales/en.json`, `src/content/locales/bn.json`, `src/app/about/page.tsx`
- **Founder Bio & Team Roster**
  - Currently: Short bio for **ATM Ridwanul Haque** (`https://atmridwanulhaque.com`) + placeholder governance section.
  - Needed: Approved full founder bio, leadership/advisory board names & roles, and whether annual reports/audit PDFs will be linked.
  - Files: `src/content/locales/en.json`, `src/content/locales/bn.json`, `src/app/about/page.tsx`

---

## 4. Programmes & Impact Calculator Assumptions
- **Programme Field Scope & Outcomes (`/programs/[slug]`)**
  - Currently: Placeholder `detailScopePlaceholder` across all 4 programmes:
    1. Mobile Hospitals & Community Health (`Programme`)
    2. WASH (`Programme`)
    3. Soft Microfinance (`Pilot`)
    4. Women-Led Enterprise & Circularity (`Programme Design`)
  - Needed: Verified beneficiary counts, Dhaka/RMG cluster locations, partner names, and field deliverables per programme (EN + BN).
  - Files: `src/content/programs.ts`, `src/content/locales/en.json`, `src/content/locales/bn.json`, `src/app/programs/[slug]/page.tsx`
- **Impact Calculator Unit Costs & Exchange Rates**
  - Currently (`src/lib/currency.ts`):
    - Reference rates: `USD = 1/120 BDT`, `EUR = 1/130 BDT`, `GBP = 1/152 BDT`
    - Placeholder ratios: `500 BDT` per mobile clinic visit, `350 BDT` per MHM/hygiene kit, `150 BDT` per clean water access day.
  - Needed: Real programme unit costs approved by the team (or confirmation to label estimates as illustrative) and preferred reference FX rates.
  - Files: `src/lib/currency.ts`, `src/components/donation/ImpactCalculator.tsx`

---

## 5. Donations, Banking & Payment Gateways
- **Mode A — Direct Bank & MFS Account Details (`src/lib/payments/pledgeService.ts`)**
  - Currently:
    - Bank Name: `"Partner Bank (To be finalized)"`, Branch: `"Dhaka Branch"`
    - Account Number: `"XXXX-XXXX-XXXX-XXXX"`, Routing Number: `"XXXXXXXXX"`
    - bKash: `"01XXX-XXXXXX"`, Nagad: `"01XXX-XXXXXX"`, Rocket: `"01XXX-XXXXXX-X"`
  - Needed: Verified NGO bank account details (account title, bank, branch, account no., routing/SWIFT for international wires) and active Merchant/Agent/Personal MFS numbers + account type (Send Money vs. Payment).
  - Files: `src/lib/payments/pledgeService.ts`, `src/components/donation/CheckoutPanel.tsx`
- **Mode B — Payment Gateway Credentials & Legal Readiness**
  - Currently: Adapter stubs ready (`sslcommerzAdapter.ts` for `BDT`; `stripeAdapter.ts` for `USD`/`EUR`/`GBP`).
  - Needed: Confirmation on launch timing for SSLCommerz and Stripe, merchant credentials/webhook backend target, and receipt/acknowledgment workflow.
  - Files: `src/lib/payments/sslcommerzAdapter.ts`, `src/lib/payments/stripeAdapter.ts`

---

## 6. Publications, Media & Photography
- **Real Publications, Press Links & PDFs (`src/content/publications.ts`)**
  - Currently: 3 placeholder entries (`pub-1` News, `pub-2` Blog, `pub-3` PDF) all pointing to `urlPlaceholder: "#"`.
  - Needed: Actual press article URLs, field dispatch stories (EN + BN), publication dates, and PDF files (or hosted URLs).
  - Files: `src/content/publications.ts`
- **Photography & Media Captions**
  - Currently: Images in `public/images/` (`hero-dhaka-community.JPG`, `founder-dhaka-field.JPG`, `founder-dhaka-field2.JPG`, `program-*.jpg`).
  - Needed: Confirmation that all images have subject consent/rights and accurate captions/alt-text (note: `03_AboutFounder.tsx` and `about/page.tsx` reference `/images/founder-dhaka-field.jpg` — verify exact filename casing for Linux/case-sensitive deployments since files on disk are `.JPG`).
  - Files: `public/images/`, `src/components/landing/03_AboutFounder.tsx`, `src/app/about/page.tsx`

---

## 7. Form Submission & Backend Destination
- **Target Destination for Interactive Forms**
  - Currently: Client-side preview confirmations only:
    - Donation Pledge (`CheckoutPanel.tsx`)
    - Contact Form (`contact/page.tsx`)
    - Get Involved Modal (`VolunteerPartnerModal.tsx` — Volunteer / CSR / Partner)
  - Needed: Where submissions should be routed at launch (e.g., email forwarding via Resend/SMTP, Google Sheets/Airtable webhook, or database API) and notification recipient addresses.
