# Ask Atlas on Cloudflare Workers

Ask Atlas looks up published AtlasEveryday content before writing an answer. Search Atlas runs the same keyword ranking in the browser without sending a query to the Worker. Neither mode searches the open web. References come from the public site, including provider links and source links on the selected pages.

## Updating the existing Worker

1. From the repository root with Node 24, run `node tools/version-assets.mjs` to refresh the website and its search index. Review the generated changes.
2. Run `node --test tests/ask-atlas.test.mjs` and `node tools/version-assets.mjs --check`.
3. Produce the self-contained dashboard file with `node tools/bundle-atlas-worker.mjs > finbridge-ai.txt`. On Windows PowerShell 5, use `cmd /c "node tools/bundle-atlas-worker.mjs > finbridge-ai.txt"` to preserve UTF-8. The file should end with `// END finbridge-ai`. Keep this generated export out of Git.
4. Save the current version of `finbridge-ai` for rollback. In its Cloudflare code editor, replace the entire entry file with the generated module. The source in `src/index.js` imports other files and cannot be pasted by itself.
5. Keep the existing Workers AI binding `AI` and Rate Limiting binding `RATE_LIMITER`. The repository configuration uses 10 requests per 60 seconds with namespace 3127. Keep existing routes, domain settings and other Workers unchanged.
6. Deploy the Worker first. Then release the matching website pages, JavaScript and `atlas-search.json` together. The old chat sends compatible question prefixes but can still append its own unrelated shortcut. The new chat can fall back to local search while the Worker is unavailable.
7. Test on https://atlas-everyday.com/ with a new chat. Switch from monthly budget to Anmeldung, ask what documents to bring, then try sending money to Pakistan. Confirm that the references change. Try Search Atlas for a glossary term and check the browser sends no AI request. If needed, use the previous Worker version in Cloudflare Deployments.

## Data flow and limits

- The site build indexes public titles, descriptions, addresses and words from article bodies. It includes course directory entries used by the interactive site. The generated index is served as a public JSON file and refreshed with the normal site build.
- The Worker checks the public index, using the packaged snapshot when unavailable. It reads up to four selected public page bodies. If a body cannot be fetched, the corresponding description can still be used. The packaged index has the coverage of the build that generated it. Rebuild and deploy the Worker when changing the search logic or snapshot format.
- Workers AI uses `@cf/meta/llama-3.3-70b-instruct-fp8-fast`. Weak matches can require one extra model call to rephrase the query. Monitor actual usage and latency. A rate limiter is not a spending cap.
- The chat sends the question, selected language, optional situation and up to three recent questions within a 4,000-byte request. The Worker considers earlier questions only for a follow-up. It ignores legacy topic hints. Avoid sensitive details. The separate letter flow sends only excerpts explicitly submitted for explanation. It never searches for the letter text.
- The Worker does not persist requests or answers. It does not forward prompts to the website, read local transactions or query D1. Public page requests are ordinary GETs without visitor headers. Existing platform processing and rate limiting still apply.
- Responses are educational. A model can still misinterpret an article. Check dates, eligibility, fees and other consequential details with the responsible office or provider.

## Troubleshooting

Direct navigation to the Worker URL is not a chat test. The browser sends JSON by POST from the allowed website origin. A 403 means a different or missing origin, 413 means the body is too large, 429 indicates rate limiting and 503 can indicate a missing limiter or another temporarily unavailable dependency. If replies are always labelled as excerpts, check the AI binding, model availability and usage limits. Search-only reads the public index without AI.
