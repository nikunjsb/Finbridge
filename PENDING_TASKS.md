# AtlasEveryday selected-task checklist

Public website name: **AtlasEveryday — Germany · Deutschland** (approved 13 November 2026). Existing FinBridge repository/service identifiers and the tester link are retained; the open items below track remaining verification work.

Owner selection: 13 November 2026. IDs 1–18 match the original chat checklist; items 19–22 record the security work, homepage/topic organization, investment-planner expansion and shared colour accents approved on 13 November. Check an item only after its implementation and relevant published-site verification. The wider roadmap can retain additional coverage even when a bounded release item is complete.

## 28 December 2026 · Combined release #57

The owner approved the Opportunity Card budget and arrival links, a shared seven-city service selector, six destination-specific departure checklists, Featured guides, topic-based news recommendations, six new FAQs and news return navigation. The city selector is embedded in existing pages. Dedicated city URLs and broader coverage remain open. The feed includes three new articles and a revision to the specialist pilot story.

## Content and navigation requests — 23 December 2026

### High priority

- [x] Feature frequently used guides on Home. Use “Featured guides” until traffic data supports a popularity ranking.
- [x] Keep news filters compact on phones so readers see headlines immediately. Preserve the selected filters and scroll position on return.
- [x] Show relevant guides and calculators under every news article. Use shared topic metadata and check link destinations.
- [ ] Create city pages linking local registration, public transport, language classes and official services. Preserve the selected city across tabs.

### Medium priority

- [ ] Offer an opt-in weekly email digest with an unsubscribe link.
- [ ] Add events and community activities with city and date filters. Hide expired events.
- [ ] Create a verified expat services directory with review dates and clear sponsorship disclosures.

See the [23 December news review](REVIEWS/2026-12-23-news.md) for the separate publication queue.

## Completed — 13 December 2026

- [x] Desktop and mobile redesign completed, confirmed by the owner. Item 3 covers remaining device testing.

## Completed and verified — 13 November 2026

- [x] **1. Asset versions:** dependency-based versions, repeatable freshness check and shipped-build footer verified on a normal reload.
- [x] **2. Page wording:** local search versus contextual AI explained; return card no longer promises four steps.
- [x] **4. Guided tax opportunity finder:** employee, student, family, newcomer and returnee starting points; evidence and review statuses.
- [x] **9. Insurance, pension and donation checks:** certificate/prefilled/duplicate review, net personal spending and supported ordinary donation screening.
- [x] **10. Family, student and part-year paths:** assessment, childcare, initial/subsequent education and arrival/departure preparation.
- [x] **11. Germany–India guidance:** tax/residence/RNOR, banking redesignation, income/investment literacy, gifts/assets, return and transfer-quote comparison.
- [x] **12. Adviser exports and supported tax-effect estimates:** year-filtered TXT/CSV/print packs, private receipt/date/basis fields and guarded 2026 tariff illustrations.
- [x] **13. Calculator reference checks:** 64 passing local checks, including 40 new planning/reference tests and three independently observed official tariff outputs plus one official payroll example. Broader individual payroll/financial coverage remains in QA.

- [x] **20. Homepage and topic organization:** featured arrival guide, reviewed updates, four life stages, six topic hubs, guide cards and connected tools/official sources. Published and live-verified; desktop/mobile, search and keyboard checks passed. [Release evidence](REVIEWS/2026-11-13-portal-navigation.md).

- [x] **21. Broader investment and savings planner:** savings goals, annual contribution increases/top-ups, fees, inflation, three growth assumptions, manual EUR/INR, three saved comparisons, yearly CSV and eight investment-type explainers. Published and live-verified; 27 new checks pass (91 total), with desktop/mobile and export/persistence checks. [Release evidence](REVIEWS/2026-11-13-investment-planner.md).

- [x] **22. Shared colour accents:** the overview's sage, sand, blue and rose now extend to inner-page cards, icons, labels, selected categories and focus outlines. Published and live-verified; main routes, representative mobile layouts and accent contrast checked; 91 existing tests pass. [Release evidence](REVIEWS/2026-11-13-page-colours.md).

Tax-planning feature commit [`8e753ad8af4a`](https://github.com/nikunjsb/Finbridge/commit/8e753ad8af4ad5d358bb8ad4cf856cafd1aeadf9) passed [Pages deployment](https://github.com/nikunjsb/Finbridge/actions/runs/43398676203) at **10:13 CET**. Live checks verified the planner, review states, downloads/year selection and key existing calculators. See the release review for scope and limits.

## Completed and verified — 14 November 2026

Owner selected three more pending tasks on 14 November:

- [x] **5. Deeper work-expense planning:** dated office/home/domestic travel records, duplicate-day checks, reimbursements, equipment thresholds/month-based depreciation, phone/internet work use and initial/professional education screening (TS02–TS03).
- [x] **7. Parent-support calculator:** one/two-parent income/assets and need review, dated transfers, support months, country adjustment, shared-pot household allocation, other donors and standard donor affordability (TS05).
- [x] **8. Household-services checker:** invoice/statement labour versus materials, bank-payment evidence, reimbursements/duplicates, separate household-wide service/craft limits and potential direct tax-credit calculation (TS06).

All three support **2025/2026** within their stated numerical scope and are published/live-verified. Local save, per-year reload, worksheet/adviser TXT, JSON backup, mobile reflow and **140 passing tests** are recorded in the [release evidence](REVIEWS/2026-11-14-tax-workbenches.md). Worksheet candidates are not approved claims or refunds. The relocation/double-household extension remains pending.

## Owner-approved work — 14 November 2026, self-filing and planning

Published and live-verified; see the release evidence below:

- [x] **23. Find your situation:** 13 overlapping profiles, year changes and unsure-answer paths, English questions with German section names and current coverage notes.
- [x] **24. Two guided self-filing preparation journeys:** working student and commuting employee; evidence, conditional eligibility, relevant existing tools and downloadable TXT plan. No return submission or refund calculation.
- [x] **25. Investment-tax comparison requirements:** shared-profile baseline, affordability, distinct tax treatments, fair comparisons and release tests defined in [the specification](INVESTMENT_TAX_COMPARISON_SPEC.md). The numerical optimiser is a separate pending implementation.

Local and live verification evidence: [self-filing companion review](REVIEWS/2026-11-14-self-filing-companion.md). These items do not complete TS04 or replace the scheduled Sunday audits.

## Owner-approved expense workspace — 14 November 2026

- [x] **26a. Connected expense records and planning:** edit/duplicate, year summaries, clear allowance labels, overlap checks, reviewed 2026 work-tax comparisons, paid/planned scenarios, six preparation checklist selections and PDF/TXT/CSV tax-pack downloads. Published in commit `8964b55bdf4517a3f494d6462fd7d5a4830ee693` with successful Pages run `43609869136`. Live edit-in-place, record/checklist reload persistence and responsive checks at 320, 390, 700, 900 and 1348px pass. Local ZIP/PDF checks and 174 tests pass. The readable-report follow-up is also published and live-verified: clearer allowance/spending descriptions, evidence/next actions/form names and a raw-input appendix. TXT and ZIP/PDF downloads pass independent checks; 178 tests pass. Attachment verification remains separate in 26b. [Scope and evidence](REVIEWS/2026-11-14-expense-workspace.md).
- [ ] **26b. Evidence and tax-pack restore browser verification:** local PDF/JPEG/PNG storage, attachment downloads and missing-ID ZIP restore are implemented; byte/type/size/CRC/manifest tests pass. The browser file-selection permission was declined, so attachment selection/storage and restore were not exercised end to end. No workaround or second upload attempt was made. Keep this verification pending.

## Completed and verified — 16 November 2026

- [x] **6. Relocation/double-household expansion (bounded 2026 preparation):** own-household/centre-of-life/financial participation screening; dated land/air and first/final journeys; furnishing depreciation; domestic meals; moving actuals; reimbursements; overlaps; local save and readable adviser exports. Published and live-verified after successful Pages deployment; 203 tests pass, including 25 new reference/security/data-consistency checks. [Scope, evidence and advanced cases](REVIEWS/2026-11-16-relocation.md). Advanced cases remain **6b**, rather than being represented as supported calculations. Focused question-history/backup fixes do not complete the broader security review.

## Operations and quality checks

- [ ] **15. Cloudflare verification:** deployed versions/bindings, logging, cron executions and retention. The owner confirmed deletion after 14 days. Verify the deployed bindings, recent cleanup runs and new entries, including the reported gap in visit records. Keep visitor data out of public evidence.
- [ ] **14. Wider accessibility and performance checks:** partially tested 17 November: 17 routes × four widths, actual 200%/400% zoom and representative forms. Mobile drawer focus, navigation bypass and route focus were fixed and [browser-tested on 18 November](REVIEWS/2026-11-18-mobile-navigation.md); the 24 November production Lighthouse run traced mobile startup movement to the footer. See [24 November review](REVIEWS/2026-11-24-privacy-accessibility.md) for the contrast, layout and missing-state fixes. Screen-reader, contrast, device and error-state coverage remains incomplete. [Browser evidence and BQA-01–04](REVIEWS/2026-11-17-browser-qa.md).

## Security and repository access

- [ ] **19. Security review and hardening:** backup/import and rendering safety, browser policy/headers, third-party scripts, Worker validation/rate limits, repository protection and secret/account controls. [Scope and completion criteria](SECURITY_PLAN.md). Review whether the source repository can be private while keeping the public website available. Document which files visitors can still download and verify the deployment plan before changing repository visibility.

## Other pending work

- [ ] **3. Full desktop/mobile regression:** 17 November browser pass covers 17 routes at 320/390/768/1280 px and representative forms; [evidence and limits](REVIEWS/2026-11-17-browser-qa.md). Full route/edge-case/device regression remains incomplete.
- [ ] **6b. Further relocation cases:** same-year unused housing-limit pooling, meal-clock restarts, older assets, foreign accommodation, additional tax years and detailed moving-cost BUKG/AUV limits. These remain explicit review cases in the first extension; no numerical claim is made for them.
- [ ] **16. Private owner dashboard and Cloudflare monitoring** — Build a mobile-friendly, authenticated dashboard using restricted read-only reporting access. Keep credentials server-side. Choose the reporting endpoint and verify delivery to the owner in ChatGPT independently of news and Instagram schedules.
  - [ ] Check availability, response time, Worker errors, AI, feedback, location recording, D1 cleanup, traffic spikes and deployment failures every 30 minutes. Alert on incidents and suppress repeat notifications for the same outage.
  - [ ] At 08:00 Europe/Berlin, report the previous day’s visits, page views, growth, countries, popular pages, referrers, devices and browsers. Include aggregate D1 regions and cities where available, opt-in topic counts and unsuccessful searches. Keep location events distinct from visits and unique people. Exclude individual coordinates and browser identifiers.
  - [ ] Summarise weekly growth and top content on Sundays. On the first of each month, report the previous month’s performance and suggested improvements. Use aggregate history for comparisons and preserve 14-day location retention.
- [ ] **17. Operator/contact and legal notices:** operator name, postal address and tested email published. Owner confirmed final editorial responsibility for Expat updates. Privacy notice now identifies the controller, Gmail, and the purposes/bases for hosting, abuse protection, statutory requests and optional precise-location/topic reporting. Outstanding: substantiate the remaining bases, especially regional counts after denial, optional device storage, retention for email/feedback and provider-specific transfer safeguards. See [24 November review](REVIEWS/2026-11-24-privacy-accessibility.md).
- [ ] **18. Hosting and HTTPS redirects.** Checked 16 December 2026. https://atlas-everyday.com/ served the site over HTTPS and www redirected to that address. The original GitHub Pages tester links for the homepage and /news/ preserved their paths but redirected to HTTP. Check HTTPS enforcement and verify both paths stay on HTTPS throughout the redirect chain.

Release destinations and dependencies: [RELEASE_PLAN.md](RELEASE_PLAN.md). Detailed tax criteria: [TAX_SAVINGS_ROADMAP.md](TAX_SAVINGS_ROADMAP.md). Validation: [13 November review](REVIEWS/2026-11-13-tax-planning.md).

## Owner-approved property purchase planner — 16 November 2026

- [x] **27. Property purchase and rental investment planning:** published and live-verified on 16 November 2026. Upfront cash, amortisation/refinancing, dated quote scenarios, rent/vacancy/costs, conditional 2026 rental-tax effects, expected/difficult cases, equity/gain reconciliation, local save and TXT/CSV. 240 tests pass; [scope and verification](REVIEWS/2026-11-16-property-planner.md). The wider multi-investment optimiser remains a separate pending implementation; this property tool is not that optimiser.

Property-planner follow-up: [targeted flaw/flow review](REVIEWS/2026-11-16-property-flow-review.md) records incomplete-input, interim-funding, sale-cost and refinancing fixes, with five additional regressions. Wider security and operational checks retain their separate pending statuses.

Property layout follow-up: shorter basic form, adaptive own/rental/mixed fields, optional tax opt-in and separate cash/tax/equity results. [Review](REVIEWS/2026-11-16-property-structure.md).
