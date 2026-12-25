// Produce one ES module compatible with the Cloudflare dashboard editor.
import { readFileSync } from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const core=read('atlas-search.js').replace(/^export /gm,'');
const worker=read('ai-worker/src/index.js').replace(/^\/\/.*\n\/\/.*\n/,'').replace(/^import .*;\n/gm,'');
if(/^import /m.test(core+worker)||!worker.includes('export default {'))throw new Error('Review Worker imports');
const index=read('atlas-search.json').trim();
JSON.parse(index);
process.stdout.write([
  '// AtlasEveryday • finbridge-ai • Cloudflare ES module • paste this entire file.',
  '// Bindings: AI (Workers AI), RATE_LIMITER (Rate Limiting). No API key goes here.',
  core,worker,
  '// Public search snapshot used only when the current site index cannot be read.',
  'const snapshot=JSON.parse('+JSON.stringify(index)+');','// END finbridge-ai',''
].join('\n'));
