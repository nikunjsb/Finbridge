import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pageDigest, sitemapFiles, calculationInputs, validateState } from '../tools/sitemap.mjs';
import { changedUrls, publicKey, submit, verifyLive } from '../tools/indexnow.mjs';
import { siteOrigin } from '../tools/social-metadata.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const lastmod = '2026-01-01', now = '2026-03-15T16:30:00.000Z';
const one = {digest:'1'.repeat(32),lastmod}, two = {digest:'2'.repeat(32),lastmod};

test('sitemap dates agree with all tracked public URLs and survive another build', () => {
  const state = JSON.parse(read('tools/sitemap-state.json'));
  const xml = read('sitemap.xml');
  const pages = [...xml.matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].map(([,url,date])=>{
    const href = new URL(url).pathname;
    assert.equal(url,siteOrigin+href);
    assert.equal(date,state[href].lastmod);
    return {href,digest:state[href].digest};
  });
  assert.equal(pages.length,Object.keys(state).length);
  assert.equal(sitemapFiles(pages,state).xml,xml);
  assert.deepEqual(changedUrls(state,state),[]);
});

test('only added or meaningfully edited pages receive a new date, including same-day edits', () => {
  const before = {'/':one, '/removed/':two, '/edited/':{...one,lastmod:'2026-03-15'}};
  const pages = [{href:'/',digest:one.digest},{href:'/added/',digest:two.digest},{href:'/edited/',digest:two.digest}];
  const next = JSON.parse(sitemapFiles(pages,before,now).state);
  assert.equal(next['/'].lastmod,lastmod);
  assert.equal(next['/added/'].lastmod,now);
  assert.equal(next['/edited/'].lastmod,now);
  assert.deepEqual(changedUrls(before,next),['added','edited','removed'].map(p=>siteOrigin+'/'+p+'/'));
  assert.deepEqual(changedUrls(next,{...next,'/':{...one,lastmod:now}}),[]);
  assert.throws(()=>sitemapFiles([...pages,pages[0]],before,now),/duplicate/);
  assert.throws(()=>sitemapFiles(pages,{'/':{...one,lastmod:'2035-01-01'}},now),/Future/);
});

test('ignore global rebuilds and review-only timestamps, retain body changes and source links', () => {
  const html = read('news/index.html');
  const changeClock = html.replace(/<time[^>]*>[^<]+<\/time>/,'<time>New review</time>');
  assert.notEqual(changeClock,html);
  assert.equal(pageDigest(html),pageDigest(changeClock.replace(/<footer>[\s\S]*/,'<footer>Changed footer')));
  assert.notEqual(pageDigest(html),pageDigest(html.replace('<h1>','<h1>Changed ')));
  assert.notEqual(pageDigest(html),pageDigest(html.replace('href="/news-archive/"','href="/another-archive/"')));
  const salary = read('tools/german-net-salary-calculator/index.html');
  const sources = calculationInputs('salary',read);
  assert.equal(pageDigest(salary,sources),pageDigest(salary.replace(/\?v=\w+/g,'?v=abc'),sources));
  assert.notEqual(pageDigest(salary,sources),pageDigest(salary,calculationInputs('salary',name=>
    name === 'salary-options.js' ? read(name)+'\nconst newRate = 1;' : read(name))));
});

test('reject invalid dates, noncanonical URLs and empty state', async () => {
  assert.throws(()=>validateState({}),/Empty/);
  assert.throws(()=>validateState({'/':{...one,lastmod:'2026-02-30'}}),/lastmod/);
  for(const path of ['//example.org/', '/../private/', '/news/?id=1', '/#salary', '/index.html', '/BAD/']) {
    assert.throws(()=>changedUrls({'/':one},{[path]:one}),/Invalid/);
  }
  await assert.rejects(submit(['https://atlas-everyday.com.example.org/'],publicKey(),assert.fail),/invalid/);
});

test('the published sitemap and the public verification file must both match', async () => {
  const key = publicKey();
  const fake = async url => new Response(url === siteOrigin+'/'+key+'.txt' ? key+'\n' : 'old');
  await verifyLive(key,'old',fake);
  await assert.rejects(verifyLive(key,'new',fake),/sitemap/);
  await assert.rejects(verifyLive(key,'old',async()=>new Response('wrong')),/key/);
  await assert.rejects(verifyLive(key,'old',async()=>new Response(null,{status:404})),/404/);
});

test('IndexNow posts one bounded, deduplicated batch per 10,000 URLs and fails on errors', async () => {
  const key = publicKey(), requests = [];
  const fake = async (target,options) => {
    assert.equal(target,'https://api.indexnow.org/indexnow');
    assert.equal(options.method,'POST');
    assert.equal(options.redirect,'error');
    const data = JSON.parse(options.body);
    assert.equal(data.host,'atlas-everyday.com');
    assert.equal(data.key,key);
    assert.equal(data.keyLocation,siteOrigin+'/'+key+'.txt');
    requests.push(data.urlList);
    return new Response(null,{status:requests.length===1 ? 200 : 202});
  };
  await submit([],key,fake);
  assert.equal(requests.length,0);
  const items=Array.from({length:10001},(_,i)=>siteOrigin+'/news/test-'+i+'/');
  await submit([...items,items[0]],key,fake);
  assert.deepEqual(requests.map(r=>r.length),[10000,1]);
  assert.deepEqual(requests.flat(),items);
  for(const status of [403,422,429,500]) await assert.rejects(
    submit([siteOrigin+'/'],key,async()=>new Response(null,{status})),new RegExp(String(status)));
});
