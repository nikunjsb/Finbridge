# Local payroll calculation dependencies

The existing browser calculator uses the independently published MIT-licensed `lohnsteuerrechner` 1.0.7, with `decimal.js` 10.6.0 (the version formerly resolved by the CDN). This local copy avoids executing a dynamically generated remote module in visitors' browsers. It is not a new tax algorithm, and is not endorsed by the BMF.

Source archives and registry SHA-512 integrity values:

- https://registry.npmjs.org/lohnsteuerrechner/-/lohnsteuerrechner-1.0.7.tgz — `sha512-X4YW4cbVwfeuGsag+LX5AkbcFaY8qQeqb5MJiIYBQdRWXsZzCdDNN886U54yba5aNiXP3x8iKCnRuOQDByiBrQ==`
- https://registry.npmjs.org/decimal.js/-/decimal.js-10.6.0.tgz — `sha512-YpgQiITW3JXGntzdUmyUR1V812Hn8T1YVXhCu+wO3OpS4eU9l4YdD3qjyiKdV6mvV29zapkMeD390UVEf2lkUg==`

Keep both included MIT licence notices. `core.js` is the package's `dist/core/index.js`, relocated alongside its original chunk. The chunk's bare `decimal.js` imports refer to the local unmodified ESM `decimal.mjs` copy. The website's asset-version generator also adds content-derived query strings to local imports. No payroll algorithm or decimal arithmetic is modified. Only the core calculation bundle is included, not React bindings.

Update by verifying the new archive integrity, reviewing relevant source changes and licences, and running all published reference/UI checks before release. Do not fetch a fresh remotely bundled executable at runtime.
