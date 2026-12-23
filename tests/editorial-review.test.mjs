import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { changedStories, checkSelection, reviewPullRequest } from '../tools/editorial-review.mjs';

import { revision } from '../tools/news-validation.mjs';
const article={id:'pilot',category:'Healthcare',title:'Pilot',summary:'Pilot planned',status:'Proposed',
  published:'2026-01-02',verified:'2026-01-03',url:'https://example.org/',sourceName:'Ministry'};
test('review compares the target catalog, including edits and new items',()=>{
  assert.deepEqual(changedStories([], [article]), ['pilot']);
  assert.deepEqual(changedStories([article], [article]), []);
  assert.deepEqual(changedStories([article], [{...article,status:'Changed'}]), ['pilot']);
  assert.throws(()=>changedStories([article], [{...article,id:'other'}]),/Archive/);
});
test('one owner decision can select a subset or all without a second reviewer',()=>{
  const other={...article,id:'second',title:'Second',summary:'Another story'};
  const approve = item => ({id:item.id, revision:revision(item), editor:'Site owner', decision:'approved'});
  const selected = [approve(article)];
  assert.deepEqual(checkSelection([], [article], selected), ['pilot']);
  assert.throws(()=>checkSelection([], [article,other], selected), /approval required for second/);
  assert.deepEqual(checkSelection([], [article,other], [...selected,approve(other)]), ['pilot','second']);
  assert.throws(()=>checkSelection([], [{...article,title:'Changed'}], selected), /approval required/);
  assert.deepEqual(checkSelection([article],[article],[]), []);
});
if (process.env.GITHUB_ACTIONS==='true' && process.env.GITHUB_EVENT_NAME==='pull_request') {
  test('verify selected news against the target branch',async()=>{
    await reviewPullRequest(JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,'utf8')));
  });
}
