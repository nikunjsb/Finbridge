import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { changedStories, checkReviews, reviewPullRequest } from '../tools/editorial-review.mjs';

const pr={user:{id:42},head:{sha:'revision'}};
const article={id:'pilot',category:'Healthcare',title:'Pilot',summary:'Pilot planned',status:'Proposed',
  published:'2026-01-02',verified:'2026-01-03',url:'https://example.org/',sourceName:'Ministry'};
const review={user:{id:65,type:'User'},commit_id:'revision',author_association:'COLLABORATOR',
  body:'Approve news: pilot',state:'APPROVED'};
test('review compares the target catalog, including edits and new items',()=>{
  assert.deepEqual(changedStories([], [article]), ['pilot']);
  assert.deepEqual(changedStories([article], [article]), []);
  assert.deepEqual(changedStories([article], [{...article,status:'Changed'}]), ['pilot']);
  assert.throws(()=>changedStories([article], [{...article,id:'other'}]),/Archive/);
});
test('review is human, independent, specific to each story and current commit',()=>{
  checkReviews(pr,['pilot'],[review]);
  assert.throws(()=>checkReviews(pr,['pilot','other'],[review]),/other/);
  for (const patch of [{body:'OK'},{user:{id:42,type:'User'}},{user:{id:65,type:'Bot'}},
    {author_association:'NONE'},{commit_id:'old'},{state:'DISMISSED'},{state:'CHANGES_REQUESTED'}]) {
    assert.throws(()=>checkReviews(pr,['pilot'],[{...review,...patch}]));
  }
  assert.throws(()=>checkReviews(pr,['pilot'],[review,{...review,state:'DISMISSED'}]));
  assert.throws(()=>checkReviews(pr,['pilot'],[review,{...review,state:'CHANGES_REQUESTED'}]));
});
if (process.env.GITHUB_ACTIONS==='true' && process.env.GITHUB_EVENT_NAME==='pull_request') {
  test('verify independent GitHub review of revised news',async()=>{
    await reviewPullRequest(JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,'utf8')));
  });
}
