import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderNews, renderNewsReview, relatedNews, editorialPolicy } from '../news-reader.js';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const data = JSON.parse(app.match(/const expatNews=(\[[\s\S]*?\n\]);/)[1]);
const edition = '27 November 2026';

test('archived editions remain reachable and point to their current story', () => {
  const latest = renderNews(data, edition);
  const archive = renderNews(data, edition, 'archive');
  for (const entry of data.filter(item => item.supersededBy)) {
    const url = 'href="news/' + entry.id + '/"';
    assert.ok(!latest.includes(url));
    assert.ok(archive.includes(url));
    assert.ok(!relatedNews(data, entry.route).includes(url));
    assert.ok(renderNews(data, edition, entry.supersededBy).includes(url));
    assert.ok(renderNews(data, edition, entry.id).includes('href="news/' + entry.supersededBy + '/"'));
  }
});

test('stories retain unique routes and dated sources without a repeated policy', () => {
  assert.equal(new Set(data.map(item => item.id)).size,data.length);
  for (const item of data.filter(item => !item.supersededBy)) {
    assert.ok(item.published && item.published <= item.verified);
    const html = renderNews(data, edition, item.id);
    assert.ok(html.includes('Last verified'));
    assert.ok(html.includes(item.title));
    assert.ok(html.includes('class="news-sources"'));
    assert.ok(!html.includes('Editorial status'));
    assert.ok(html.endsWith('</article>'));
  }
});

test('public update date uses Berlin time without displaying internal review details', () => {
  const review = {checkedAt:'2026-06-15T22:45:00Z', lastCompletedDate:'2026-06-14', previousAttempt:{checkedAt:'2026-06-14T09:00:00Z',outcome:'published'}};
  for (const outcome of ['noChange','published','incomplete']) {
    const html=renderNewsReview({...review,outcome});
    assert.ok(html.includes('<strong>Last reviewed</strong>'));
    assert.ok(html.includes('16 June 2026') && html.includes('00:45 (Berlin time)'));
    assert.equal((html.match(/<p>/g)||[]).length,1);
    for(const label of ['Review outcome','Monitoring schedule','Earlier review','Last completed source check','Latest article published']) assert.ok(!html.includes(label));
  }
  const winter=renderNewsReview({checkedAt:'2026-11-30T09:34:52Z',outcome:'noChange'});
  assert.ok(winter.includes('30 November 2026') && winter.includes('10:34 (Berlin time)'));
});

test('live and static news pages place the review after the headlines without duplicating the policy', () => {
  const live = renderNews(data);
  const page = readFileSync(new URL('../news/index.html', import.meta.url), 'utf8');
  const staticBody = page.split('id="content" tabindex="-1">')[1].split('</div><footer><nav')[0];
  for (const html of [live, staticBody]) {
    assert.ok(html.indexOf('class="news-review"') > html.lastIndexOf('href="news/'));
    assert.ok(html.includes('href="news/'));
    assert.ok(html.includes(renderNewsReview(undefined,data.filter(item=>!item.supersededBy))));
    for(const label of ['Review outcome','Monitoring schedule','Earlier review']) assert.ok(!html.includes(label));
    assert.ok(html.includes('Latest article published'));
    assert.ok(!html.includes('AtlasEveryday uses AI'));
  }
  assert.ok(!renderNews(data, undefined, 'archive').includes('class="news-review"'));
  assert.ok(!renderNews(data, undefined, data[0].id).includes('class="news-review"'));
});

test('article editions keep their own dates on the direct link and in the app', () => {
  for (const item of data) {
    const live = renderNews(data, edition, item.id);
    const page = readFileSync(new URL('../news/' + item.id + '/index.html', import.meta.url), 'utf8');
    const dates = live.match(/<dl class="news-dates">.*?<\/dl>/)[0];
    assert.ok(page.includes(dates));
    for(const html of [live,page])assert.ok(html.indexOf(dates)>html.indexOf('class="news-sources"'));
    assert.ok(!dates.includes('Last checked'));
    for (const value of [item.publishedAt || item.published, item.updatedAt].filter(Boolean)) {
      assert.ok(dates.includes('datetime="' + value + '"'));
    }
    if (!item.updatedAt && !data.some(old => old.supersededBy === item.id)) {
      assert.ok(!dates.includes('Article updated'));
    }
  }
});

test('January family payment dates are grouped by final digit in both article views', () => {
  const item = data.find(entry => entry.id === 'kindergeld-january-2027');
  const page = readFileSync(new URL('../news/' + item.id + '/index.html', import.meta.url), 'utf8');
  for (const html of [page, renderNews(data, edition, item.id)]) {
    assert.ok(html.includes('January 2027 transfers by final digit'));
    assert.ok(!html.includes('Changes in registered unemployment'));
    [8,11,12,14,15,18,19,22,25,26].forEach((day, digit) => {
      assert.ok(html.includes(`<dt>Digit ${digit}</dt><dd>${day} January</dd>`));
    });
  }
});

import { isCurrentNews, groupOf } from '../news-reader.js';
test('news filters separate pending votes from approvals and available services',()=>{
 const groups=new Set(['Approved or scheduled','Pending or proposed','Planned or announced','In force or available','Guidance and reminders','Statistics and results']);
 for(const item of data.filter(isCurrentNews)){
   assert.ok(groups.has(groupOf(item)),item.status);
   if(item.relatedStory)assert.ok(renderNews(data,edition,item.id).includes('href="news/'+item.relatedStory+'/"'));
 }
 assert.equal(groupOf({status:'Bundestag approved — further steps pending'}),'Pending or proposed');
 assert.equal(groupOf({status:'Bundestag and Bundesrat approved'}),'Approved or scheduled');
});
test('retired local notices remain reachable only in the archive and on direct links',()=>{
 const id='trier-christmas-market-notice';
 assert.ok(!renderNews(data).includes('news/'+id+'/'));
 assert.ok(renderNews(data,edition,'archive').includes('news/'+id+'/'));
 assert.ok(renderNews(data,edition,id).includes('Archived notice'));
});

test('news year includes publication and policy years, including future editions',async()=>{
  const {newsYears}=await import('../news-reader.js');
  assert.deepEqual(newsYears({published:'2026-12-31',effective:'1 January 2027',title:'2027 fares'}),['2026','2027']);
  assert.deepEqual(newsYears({published:'2027-01-01',summary:'Changes in 2028'}),['2027','2028']);
  for(const view of [undefined,'archive']){
    const html=renderNews(data,undefined,view);
    assert.match(html,/name="year".*<option>2027<\/option>/);
  }
});

test('the policy uses the last completed editorial check in Berlin time',()=>{
  const review={checkedAt:'2026-06-15T22:45:00Z',lastCompletedDate:'2026-06-14',outcome:'incomplete'};
  assert.match(editorialPolicy(review),/datetime="2026-06-14"/);
  for(const outcome of ['noChange','published']){
    assert.match(editorialPolicy({...review,outcome}),/datetime="2026-06-16"/);
  }
  assert.match(editorialPolicy({outcome:'incomplete'}),/No completed check recorded/);
});

test('the Sources page has one dated editorial policy, with editor and corrections links',()=>{
  const html=readFileSync(new URL('../sources-and-updates/index.html',import.meta.url),'utf8');
  const policy=editorialPolicy();
  assert.equal(html.split(policy).length,2);
  assert.ok(policy.includes('href="/impressum.html">an editor</a>'));
  assert.ok(policy.includes('politics, health, legal matters and crime'));
  assert.ok(policy.includes('original German legal text'));
  assert.ok(policy.includes('ask a qualified adviser'));
  assert.ok(policy.includes('href="/feedback/?view=correction">Report a correction</a>'));
  assert.ok(policy.includes('Last editorial check'));
});

test('news pages keep one website timestamp and retain the source links without the policy text',()=>{
  for(const [path,id,item] of [['news',undefined],['news-archive','archive'],...data.map(s=>['news/'+s.id,s.id,s])]){
    const html=readFileSync(new URL('../'+path+'/index.html',import.meta.url),'utf8');
    assert.equal((html.match(/Website last updated: <time datetime="[^"]+">[^<]+\(Berlin time\)<\/time>/g)||[]).length,1,path);
    for(const view of [html,renderNews(data,undefined,id)]){
      assert.ok(!view.includes('news-site-updated'),path);
      assert.ok(!view.includes('AtlasEveryday uses AI'),path);
      if(!item)continue;
      for(const url of [item.url,...(item.moreSources||[]).map(s=>s.url),item.report].filter(Boolean)){
        assert.ok(view.includes('href="'+url.replaceAll('&','&amp;')+'"'),path+' '+url);
      }
    }
  }
});

test('dated notices stay current through their last Berlin calendar day',async()=>{
  const {noticeExpired}=await import('../news-reader.js');
  const item={expiresAfter:'2027-01-03'};
  assert.equal(noticeExpired(item,'2027-01-03'),false);
  assert.equal(noticeExpired(item,'2027-01-04'),true);
  assert.equal(noticeExpired({},'2027-01-04'),false);
});

test('year-end deadlines leave the current feed without losing archive links',async()=>{
  const {noticeExpired,isCurrentNews}=await import('../news-reader.js');
  const archive=renderNews(data,edition,'archive');
  for(const [id,lastDay,nextDay] of [
    ['voluntary-2022-tax-return-deadline','2026-12-31','2027-01-01'],
    ['berlin-new-year-night-transport-2026','2027-01-01','2027-01-02'],
    ['new-year-return-traffic-january-2027','2027-01-03','2027-01-04']
  ]){
    const story=data.find(item=>item.id===id);
    assert.equal(noticeExpired(story,lastDay),false,id);
    assert.equal(noticeExpired(story,nextDay),true,id);
    assert.equal(isCurrentNews({...story,expiresAfter:'2000-01-01'}),false,id);
    assert.ok(archive.includes('href="news/'+id+'/"'),id);
  }
});

test('expired year-end notices stay accessible only through history',()=>{
 const current=renderNews(data),archive=renderNews(data,edition,'archive');
 for(const id of ['voluntary-2022-tax-return-deadline','db-ticket-reactivation-december-2026','berlin-new-year-night-transport-2026','berlin-new-year-fireworks-zones-2026']){
  const url='href="news/'+id+'/"';
  assert.ok(!current.includes(url));
  assert.ok(archive.includes(url));
  assert.ok(renderNews(data,edition,id).includes('Archived notice'));
 }
 assert.ok(!renderNews(data,edition,'ticket2027').includes('href="news/db-ticket-reactivation-december-2026/"'));
});
