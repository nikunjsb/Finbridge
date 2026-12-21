import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { revision, validateNews } from './news-validation.mjs';

function articles(source) {
  const match = source.match(/const expatNews=(\[[\s\S]*?\n\]);/);
  if (!match) throw Error('Cannot read news catalog');
  return JSON.parse(match[1]);
}

// Compare against the actual target branch. A change to the checked-in
// release file alone cannot grant an independent review.
export function changedStories(before, after) {
  validateNews(after);
  const old = new Map(before.map(x=>[x.id,revision(x)]));
  const result = [];
  for (const story of after) {
    if (old.get(story.id) !== revision(story)) {
      if (!story.verified || !story.sourceName?.trim()) throw Error('Missing evidence for '+story.id);
      result.push(story.id);
    }
    old.delete(story.id);
  }
  if (old.size) throw Error('Archive previous stories instead of deleting them');
  return result;
}

export function checkReviews(pr, ids, reviews) {
  const decisions = new Map();
  for (const review of reviews) {
    if (!review.user || review.user.type !== 'User' || review.user.id === pr.user.id ||
        !['OWNER','MEMBER','COLLABORATOR'].includes(review.author_association)) continue;
    if (['APPROVED','CHANGES_REQUESTED','DISMISSED'].includes(review.state)) {
      decisions.set(review.user.id,review);
    }
  }
  const pending = new Set(ids);
  for (const review of decisions.values()) {
    if (review.state === 'CHANGES_REQUESTED') throw Error('An editor requested changes');
    if (review.state !== 'APPROVED' || review.commit_id !== pr.head.sha) continue;
    // The reviewer must name the stories they reviewed, including sensitive items.
    for (const line of (review.body || '').split(/\r?\n/)) {
      const match = line.trim().match(/^Approve news: ([a-z0-9-]+)$/);
      if (match) pending.delete(match[1]);
    }
  }
  if (pending.size) throw Error('Independent review required for this commit. Include a separate line per item:\n'+
    [...pending].map(id=>'Approve news: '+id).join('\n'));
}

export async function reviewPullRequest(event) {
  const pr = event.pull_request;
  const base = pr.base.sha;
  if (!/^[a-f0-9]{40}$/.test(base) || !Number.isSafeInteger(pr.number)) throw Error('Invalid PR metadata');
  const git = (...args) => execFileSync('git',args,{encoding:'utf8',maxBuffer:10_000_000});
  // Default Actions checkout has only the merge commit. Read the base as
  // text without executing code from the previous release.
  git('fetch','--no-tags','--depth=1','origin',base);
  const ids = changedStories(articles(git('show',base+':app.js')),articles(readFileSync('app.js','utf8')));
  if (!ids.length) return;
  const reviews = [];
  for (let page=1; ; page++) {
    const response = await fetch('https://api.github.com/repos/nikunjsb/Finbridge/pulls/'+pr.number+
      '/reviews?per_page=100&page='+page,{signal:AbortSignal.timeout(15000)});
    if (!response.ok) throw Error('Cannot verify editorial reviews, HTTP '+response.status);
    const batch = await response.json();
    reviews.push(...batch);
    if (batch.length < 100) break;
  }
  checkReviews(pr,ids,reviews);
}
