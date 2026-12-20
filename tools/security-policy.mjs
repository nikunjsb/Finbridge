// GitHub Pages cannot configure response headers. This CSP is enforced by
// browsers from the first meta tag after the character encoding declaration.
// Header-only directives (frame-ancestors, HSTS, X-Content-Type-Options) must
// be managed at the hosting/CDN edge, not in HTML.
const workers = [
  'https://finbridge-ai.niks-2100.workers.dev',
  'https://finbridge-feedback.niks-2100.workers.dev',
  'https://finbridge-insights.niks-2100.workers.dev',
  'https://finbridge-location-trial.niks-2100.workers.dev'
];
const turnstile = 'https://challenges.cloudflare.com';
const analyticsScript = 'https://static.cloudflareinsights.com/beacon.min.js';
export const contentSecurityPolicy = [
  "default-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `script-src 'self' ${analyticsScript} ${turnstile}`,
  "script-src-attr 'none'",
  // Existing interactive controls and SVG illustrations use inline styling.
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${workers.join(' ')} https://cloudflareinsights.com ${turnstile}`,
  `frame-src 'self' ${turnstile}`,
  "worker-src 'none'",
  "media-src 'self' blob:",
  "manifest-src 'self'"
].join('; ');
// Historic internal QA preview uses one reviewed 140-byte inline script.
// Its exact SHA-256 hash is allowed on that file only, not the public app.
export const reviewPolicy = contentSecurityPolicy.replace("script-src 'self'", "script-src 'self' 'sha256-6FDwl1IYWMUTvjL9Bb95X3zttEcYaUXKoBmk6+uGBFc='");
export const metaForPolicy = policy => '<meta http-equiv="Content-Security-Policy" content="' + policy + '"/>';
export const CSP_META = metaForPolicy(contentSecurityPolicy);
export function applySecurityPolicy(html, policy = contentSecurityPolicy) {
  const cleaned = html.replace(/<meta\s+http-equiv="Content-Security-Policy"\s+content="[^"]*"\s*\/?\s*>/gi, '');
  const charset = /<meta\s+charset="utf-8"\s*\/?\s*>/i;
  if (!charset.test(cleaned)) throw new Error('Cannot place security policy: UTF-8 declaration missing');
  return cleaned.replace(charset, value => value + metaForPolicy(policy));
}
