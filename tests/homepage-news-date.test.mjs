import test from 'node:test';
import assert from 'node:assert/strict';
import { latestNewsPublication } from '../portal.js';
import { readFileSync } from 'node:fs';
test('homepage derives date from newest active article, regardless of order or editorial edits',()=>{
  assert.equal(latestNewsPublication([{published:'2026-12-01',updatedAt:'2026-12-20'},{published:'2026-12-07'},{published:'2026-12-09',supersededBy:'current'}]),'7 December 2026');
  assert.equal(latestNewsPublication([{published:'2027-01-03'}]),'3 January 2027');
  assert.equal(latestNewsPublication([]),'');
});
test('homepage has no separate hardcoded review date',()=>{
  const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');
  const portal=readFileSync(new URL('../portal.js',import.meta.url),'utf8');
  assert.ok(!app.includes('expatNewsReviewed'));
  assert.ok(portal.includes('Latest article published'));
});

test('newer revisions use Berlin dates and preserve first publication',async()=>{
  const {latestRevisionDay,renderNewsReview}=await import('../news-reader.js');
  const stories=[{published:'2026-12-30',updatedAt:'2026-12-30T23:15:00Z'},
    {published:'2026-12-01',updatedAt:'2027-01-02T10:00:00Z',archived:true}];
  assert.equal(latestRevisionDay(stories),'2026-12-31');
  assert.equal(latestNewsPublication(stories),'30 December 2026');
  const html=renderNewsReview(undefined,stories);
  assert.match(html,/Last article update .*31 December 2026/);
  assert.match(html,/Latest article published .*30 December 2026/);
  assert.equal(latestRevisionDay([...stories,{published:'2027-01-01'}]),'');
});
