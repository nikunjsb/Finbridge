import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderNews, renderNewsReview, relatedNews } from '../news-reader.js';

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

test('stories retain unique routes, dated provenance and the bottom editorial notice', () => {
  assert.equal(new Set(data.map(item => item.id)).size,data.length);
  for (const item of data.filter(item => !item.supersededBy)) {
    assert.ok(item.published && item.published <= item.verified);
    const html = renderNews(data, edition, item.id);
    assert.ok(html.includes('Last verified'));
    assert.ok(html.includes(item.title));
    assert.ok(html.indexOf('Sources and translation') < html.indexOf('Editorial status'));
    assert.ok(html.endsWith('</footer>'));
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

test('live and static news pages put the review below the title and the editorial note last', () => {
  const live = renderNews(data);
  const page = readFileSync(new URL('../news/index.html', import.meta.url), 'utf8');
  const staticBody = page.split('id="content" tabindex="-1">')[1].split('</footer>')[0] + '</footer>';
  for (const html of [live, staticBody]) {
    assert.match(html, /Germany Expat Updates<\/h1><div class="news-review"><p><strong>Last reviewed/);
    assert.ok(html.includes(renderNewsReview(undefined,data.filter(item=>!item.supersededBy))));
    for(const label of ['Review outcome','Monitoring schedule','Earlier review']) assert.ok(!html.includes(label));
    assert.ok(html.includes('Latest article published'));
    assert.ok(html.endsWith('</footer>'));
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
test('news and footer use the same timed release stamp',()=>{
  const page=readFileSync(new URL('../news/index.html',import.meta.url),'utf8');
  const stamps=page.match(/Website last updated: <time datetime="[^"]+">[^<]+\(Berlin time\)<\/time>/g);
  assert.equal(stamps.length,2);
  assert.equal(stamps[0],stamps[1]);
});
