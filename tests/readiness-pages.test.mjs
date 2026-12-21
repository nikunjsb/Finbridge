import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderNews, reviewNotice } from '../news-reader.js';
import { funds } from '../gkv-rates.js';

const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const stories = JSON.parse(read('app.js').match(/const expatNews=(\[[\s\S]*?\n\]);/)[1]);
test('static and rendered views agree on pending source checks and corrections',()=>{
  const front=read('news/index.html');
  const current=renderNews(stories);
  for (const item of stories) {
    const note=reviewNotice(item);
    const page=read('news/'+item.id+'/index.html');
    assert.equal(page.includes('class="news-edition news-flag"'),Boolean(note));
    if(note){
      assert.ok(page.includes(note));
      assert.ok(renderNews(stories,undefined,item.id).includes(note));
      for(const html of [front,current]) assert.ok(html.includes(reviewNotice(item,true)));
    }
  }
});
test('historical editions and new guides have working public paths',()=>{
  for(const id of ['bluecard2026','commute2026']){
    assert.ok(read('news/'+id+'/index.html').includes('href="guides/germany-2027/"'));
  }
  const link='guides/health-insurance-rates/';
  for(const id of ['barmer-dak-aok-bw-2027','aok-rps-contribution-2027','tk-2027-contribution-decision','aok-bayern-contribution-2027']){
    assert.ok(read('news/'+id+'/index.html').includes('href="'+link+'"'));
  }
  const html=read(link+'index.html');
  assert.match(html,/data-page="healthcompare"/);
  for(const f of funds.filter(f=>f.next!==undefined))assert.ok(html.includes('data-rate-id="'+f.id+'"'));
  for(const path of ['sitemap.xml','llms.txt','guides/germany-2027/index.html'])assert.ok(read(path).includes(link));
});
