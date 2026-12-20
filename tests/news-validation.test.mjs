import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateNews,requireApproval,revision} from '../tools/news-validation.mjs';
const a=JSON.parse(readFileSync(new URL('../app.js',import.meta.url),'utf8').match(/const expatNews=(\[[\s\S]*?\n\]);/)[1]);
const x=a.find(x=>x.id==='urgent-specialist-pilot');
test('valid catalog including distinct events sharing one source',()=>validateNews(a));
test('single source replay, new ID and punctuation changes are caught',()=>{
 for(const patch of [{},{id:'copy',title:x.title+'!'},{id:'second',title:'New heading'}])
   assert.throws(()=>validateNews([x,{...x,...patch}]),/duplicate/i);
});
test('date and source errors stop release',()=>{
 for(const patch of [{verified:''},{sourcePublished:'2026-02-31'},{url:''},{verified:'2026-12-05'},{sourcePublished:'2099-01-01'},{sourceName:''}])
   assert.throws(()=>validateNews([{...x,...patch}]));
});
test('review must cover exact revision, including sensitive stories',()=>{
 const approval={editor:'fixture',decision:'approved',id:x.id,revision:revision(x)};
 assert.throws(()=>requireApproval([x],[]));
 assert.throws(()=>requireApproval([x],[],[{...approval,decision:'rejected'}]));
 requireApproval([x],[],[approval]);
 assert.throws(()=>requireApproval([{...x,detail:'changed'}],[x],[approval]));
 assert.throws(()=>requireApproval([],[x]));
});
test('sitemap retains historical stories and latest index excludes them',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const paths=[...read('sitemap.xml').matchAll(/<loc>https:\/\/atlas-everyday\.com\/news\/([^/]+)\/<\/loc>/g)].map(m=>m[1]);
 assert.deepEqual(paths.sort(),a.map(x=>x.id).sort());
 const latest=read('news/index.html');
 for(const item of a) assert.equal(latest.includes('href="news/'+item.id+'/"'),!(item.archived||item.supersededBy));
});
test('release record covers current articles and rejects changes without a new decision',async()=>{
 const {checkRelease}=await import('../tools/news-validation.mjs');
 const {published,approvals}=JSON.parse(readFileSync(new URL('../tools/news-release.json',import.meta.url),'utf8'));
 checkRelease(a,published,approvals);
 assert.throws(()=>checkRelease(a.map(y=>y===x?{...y,summary:'Another story'}:y),published,approvals),/approval required/);
});
