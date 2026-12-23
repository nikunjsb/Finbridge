# News publication

1. Collect and verify developments, compare against live articles and pending drafts, and give the site owner one numbered list. Mark corrections and new articles clearly. Flag unresolved items separately. Scheduled research stays draft-only.
2. The owner's chat selection is sufficient. Publish just the selected numbers or named stories. “All” selects the whole ready list. Keep the remaining drafts pending. No second reviewer or separate GitHub approval is needed.
3. Recheck sources, status and dates. Use the actual release date for new articles and preserve first publication dates on corrections. Record the owner's decision in tools/news-release.json with each selected id, exact revision, editor and approved decision. Retire superseded entries. Never regenerate the baseline to clear a failing test.
4. Run node tools/check-news-release.mjs with the previous app.js path, node tools/version-assets.mjs, node tools/version-assets.mjs --check and node --test tests/*.test.mjs. CI checks the changed revisions against the actual target branch. Archive old stories instead of deleting them.
5. Check the previous Pages deployment before committing and merging. Wait for successful release checks, deploy, and verify the news list, article links and sitemap on the live site. Report any remaining drafts separately.
