import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { contentSecurityPolicy, reviewPolicy, metaForPolicy, applySecurityPolicy } from '../tools/security-policy.mjs';
import { finbridgeAiEndpoint } from '../ai-config.js';
import { feedbackEndpoint } from '../feedback-config.js';
import { finbridgeInsightsEndpoint } from '../insights-config.js';
import { locationTrialEndpoint } from '../location-config.js';
const directives = Object.fromEntries(contentSecurityPolicy.split('; ').map(d=>{const [key,...values]=d.split(' ');return [key,values]}));
const root = new URL('../',import.meta.url).pathname;
function htmlFiles(dir) {return readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?htmlFiles(join(dir,f.name)):f.name.endsWith('.html')?[join(dir,f.name)]:[])}
test('enforces script/object/base/form restrictions without unsupported header-only directives',()=>{
  assert.deepEqual(directives['object-src'],["'none'"]);assert.deepEqual(directives['base-uri'],["'self'"]);assert.deepEqual(directives['form-action'],["'self'"]);
  assert.deepEqual(directives['script-src-attr'],["'none'"]);assert.ok(!directives['script-src'].some(x=>['*',"'unsafe-inline'","'unsafe-eval'",'https:'].includes(x)));
  assert.ok(!('frame-ancestors' in directives));assert.ok(!contentSecurityPolicy.includes('Strict-Transport-Security'));
});
test('allows only known Worker, analytics and Turnstile origins required by the app',()=>{
  for(const endpoint of [finbridgeAiEndpoint,feedbackEndpoint,finbridgeInsightsEndpoint,locationTrialEndpoint]) assert.ok(directives['connect-src'].includes(new URL(endpoint).origin));
  assert.ok(directives['script-src'].includes('https://static.cloudflareinsights.com/beacon.min.js'));
  assert.ok(directives['connect-src'].includes('https://cloudflareinsights.com'));
  assert.ok(directives['script-src'].includes('https://challenges.cloudflare.com'));assert.ok(directives['frame-src'].includes('https://challenges.cloudflare.com'));
  assert.ok(!directives['connect-src'].some(x=>x==='*'||x==='https:'||x.includes('*.workers.dev')));
});
test('every shipped HTML page has exactly one CSP before any base, stylesheet or script',()=>{
  const files=htmlFiles(root);assert.ok(files.length>90);
  for(const name of files){
    const html=readFileSync(name,'utf8'),policy=name.endsWith('/REVIEWS/2026-11-14-expense-responsive.html')?reviewPolicy:contentSecurityPolicy,meta=metaForPolicy(policy);
    assert.equal((html.match(/http-equiv="Content-Security-Policy"/gi)||[]).length,1,name);
    const pos=html.indexOf(meta);assert.ok(pos>=0,name);const active=html.search(/<(?:base|script|link\s+rel="stylesheet")\b/i);assert.ok(active<0||pos<active,name);
    assert.equal(applySecurityPolicy(html,policy),html,name);
  }
});
test('the existing review page receives the exact inline script hash and app pages do not',()=>{
  const html=readFileSync(join(root,'REVIEWS/2026-11-14-expense-responsive.html'),'utf8');const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];const hash=createHash('sha256').update(script).digest('base64');
  assert.ok(reviewPolicy.includes("'sha256-"+hash+"'"));assert.ok(!contentSecurityPolicy.includes('sha256-'));
});
test('version-pinned local payroll bundle loads without an executable CDN dependency',async()=>{
  const {calculate}=await import('../vendor/payroll-1.0.7/core.js');
  const sample=calculate(2026,{LZZ:2,RE4:500000,STKL:1,KVZ:2.5,PVZ:1});
  assert.equal(Number(sample.LSTLZZ),78583);assert.equal(Number(sample.SOLZLZZ),0);
  const app=readFileSync(join(root,'app.js'),'utf8');assert.ok(app.includes("import('./vendor/payroll-1.0.7/core.js?v="));assert.ok(!app.includes('cdn.jsdelivr.net/npm/lohnsteuerrechner'));
});
