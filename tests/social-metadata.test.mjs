import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { siteOrigin, articleImagePath, withSocialMetadata } from '../tools/social-metadata.mjs';
const root = new URL('../', import.meta.url).pathname;
const read = path => readFileSync(resolve(root,path),'utf8');
const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const stories = JSON.parse(read('app.js').match(/const expatNews=(\[[\s\S]*?\n\]);/)[1]);
const tags = (html,attr,key) => [...html.matchAll(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`,'g'))].map(m=>m[1]);

test('all public sitemap pages have unique page-specific Open Graph and Twitter metadata with valid PNG images',()=>{
  assert.ok(urls.length > 90);
  for(const url of urls){
    const path = new URL(url).pathname;
    const html = read('.'+path+'index.html');
    const story = stories.find(s=>path===`/news/${s.id}/`);
    for(const key of ['og:title','og:description','og:type','og:url','og:site_name','og:image','og:image:alt','og:image:width','og:image:height','og:image:type']) assert.equal(tags(html,'property',key).length,1,`${path} ${key}`);
    assert.deepEqual(tags(html,'property','og:url'),[url]);
    assert.deepEqual(tags(html,'property','og:type'),[story?'article':'website']);
    assert.deepEqual(tags(html,'property','og:title'),[html.match(/<title>([^<]+)<\/title>/)[1].replaceAll('>','&gt;')]);
    const img = tags(html,'property','og:image')[0];
    assert.ok(img.startsWith(siteOrigin+'/assets/social/'));
    if(story && existsSync(resolve(root,'.'+articleImagePath(story.id,story.title)))) assert.equal(img,siteOrigin+articleImagePath(story.id,story.title));
    const png = readFileSync(resolve(root,'.'+new URL(img).pathname));
    assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);
    assert.deepEqual(tags(html,'name','twitter:card'),['summary_large_image']);
    assert.deepEqual(tags(html,'name','twitter:image'),[img]);
    assert.deepEqual(tags(html,'name','twitter:title'),tags(html,'property','og:title'));
    assert.deepEqual(tags(html,'name','twitter:description'),tags(html,'property','og:description'));
    assert.equal((html.match(/rel="describedby"/g)||[]).length,1,path);
    assert.equal(withSocialMetadata(html,root,story),html,path);
  }
});
test('llms.txt is a curated guide to existing canonical public URLs',()=>{
  const file=read('llms.txt');assert.ok(file.startsWith('# AtlasEveryday\n\n> '));
  const links=[...file.matchAll(/\]\((https:\/\/atlas-everyday\.com\/[^)]*)\)/g)].map(m=>m[1]);
  assert.ok(links.length>=20);assert.equal(new Set(links).size,links.length);
  for(const link of links) assert.ok(urls.includes(link)||link===siteOrigin+'/sitemap.xml',link);
  assert.ok(links.includes(siteOrigin+'/news/'));
  assert.ok(!file.includes('workers.dev'));
});
test('future story without custom artwork receives the shared news card',()=>{
  const html='<html><head><title>Future &amp; current | AtlasEveryday</title><meta name="description" content="Quote &quot;test&quot;"/><link rel="canonical" href="https://atlas-everyday.com/news/future/"/></head></html>';
  const result=withSocialMetadata(html,root,{id:'future',title:'Future & current'});
  assert.deepEqual(tags(result,'property','og:image'),[siteOrigin+'/assets/social/news.png']);
  assert.deepEqual(tags(result,'property','og:title'),['Future &amp; current | AtlasEveryday']);
  assert.deepEqual(tags(result,'property','og:description'),['Quote &quot;test&quot;']);
});
