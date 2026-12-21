# News release review

The published map records the pre-existing articles at 39ebc01. It says nothing about independent factual verification. The owner requested release of the three prepared date corrections on 20 December 2026. No new story or substantive article edits were part of that permission.

Run node tools/check-news-release.mjs with the previous app.js path to list changed revisions. Verify each claim, source and date. Obtain specific human approval before adding the reviewed id, revision, editor and approved decision to news-release.json. Retire superseded decisions and baseline entries for revised items once released. Do not regenerate the baseline to pass a build. Use archive markers for retained history.

Run node tools/version-assets.mjs, node tools/version-assets.mjs --check and node --test tests/*.test.mjs. The generator and CI check the catalog against the release file. Protect changes to the manifest and validation code through independent review. This repository check does not enforce GitHub permissions or prevent direct pushes.

## Independent review in pull requests

The verify job compares article records in app.js with the actual base commit. For every new or changed story, a human repository owner, member or collaborator other than the PR author must approve the current head in GitHub. Include the following line in the approval body for each reviewed article, replacing the example ID.

    Approve news: example-story-id

Check the text, status, sources, timing, privacy and reader impact before approving. Include politics, health, law, crime, accidents, named private people and minors in this review. A recorded release decision alone cannot satisfy this check. After review, rerun the verify job on that same commit. A new commit needs fresh approval. Keep the scheduled workflow draft-only.

This check runs on pull requests. Direct pushes and changes to check code require repository-level controls. Configure a main branch ruleset requiring pull requests and the GitHub Actions verify check on an up-to-date branch. Restrict changes to these rules and the review code to trusted maintainers. The repository needs a second trusted reviewer for owner-authored news edits.
