# News release review

The published map records the pre-existing articles at 39ebc01. It says nothing about independent factual verification. The owner requested release of the three prepared date corrections on 20 December 2026. No new story or substantive article edits were part of that permission.

Run node tools/check-news-release.mjs with the previous app.js path to list changed revisions. Verify each claim, source and date. Obtain specific human approval before adding the reviewed id, revision, editor and approved decision to news-release.json. Retire superseded decisions and baseline entries for revised items once released. Do not regenerate the baseline to pass a build. Use archive markers for retained history.

Run node tools/version-assets.mjs, node tools/version-assets.mjs --check and node --test tests/*.test.mjs. The generator and CI check the catalog against the release file. Protect changes to the manifest and validation code through independent review. This repository check does not enforce GitHub permissions or prevent direct pushes.
