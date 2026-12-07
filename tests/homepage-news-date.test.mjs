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
