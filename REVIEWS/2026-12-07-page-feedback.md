# Page helpfulness feedback — 7 December 2026

## Change

Guides, calculators, preparation tools, checklists and individual news articles offer “Was this helpful?” with Yes / Not really buttons. A negative choice reveals four optional predefined reasons: unclear information, missing information, outdated information or a broken tool. Overview, search, settings/privacy, feedback and news index/archive pages do not collect article ratings.

Votes use the existing Cloudflare feedback Worker and its server-verified Turnstile protection. They create private feedback issues with a `Page rating:` title, public page identity, rating and optional reason. No new backend deployment, login, public counter, free-text field, visitor ID, finance inputs, current URL or query parameters are added. The anti-spam script loads only when a visitor chooses to send feedback.

Successful delivery is remembered per page in a separate local browser record. Failed requests remain retryable and are not represented as received. Repeat and concurrent clicks in the same browser session are limited. Clearing browser data or switching browsers can bypass this limit; this is not a one-person-one-vote system. Clear local data removes the rating record too. Privacy text discloses the transfer and local storage.

## Verification

- 257 automated tests pass, including eight new page-feedback cases: content identity/privacy, allowed reasons, saved-state validation, per-page deduplication, failure/retry, concurrent clicks, blocked storage and compatibility with the unchanged Worker for both choices and all four reasons.
- Asset-version verification and JavaScript syntax checks pass.
- Desktop browser fixture verified negative vote + reason, success message, saved choice after reload, repeat-vote disablement, failed positive submission and successful retry.
- A 390px embedded browser viewport verified optional reasons, readable controls and no horizontal document overflow (client/scroll width both 390px).
- A normal generated Anmeldung guide rendered the integrated widget.
- Browser fixture used synthetic delivery and simulated spam verification only. No real ratings were generated in those checks.
- A command-line request to the live feedback Worker received Cloudflare 403/1010; it did not create an issue or prove server-side receipt. A real visitor submission through the live anti-spam check is a separate verification step.

## Owner review

In the private `nikunjsb/finbridge-feedback` issue list, search `is:issue "Page rating:"`. Each issue identifies the rated page, Helpful / Not helpful and any reason. Review positives and negatives together per page; do not treat these voluntary responses as a representative survey. Private submissions must not be copied into public issues or commits.

## Release

Publish only after rechecking the latest main head, the matching successful Pages deployment and absence of active Pages work. Keep all source, generated asset versions, tests and this review in one release. Deployment and live appearance are verified after the push rather than assumed from local checks.
