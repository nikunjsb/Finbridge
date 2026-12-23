import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { revision, validateNews, requireApproval } from './news-validation.mjs';

function articles(source) {
  const match = source.match(/const expatNews=(\[[\s\S]*?\n\]);/);
  if (!match) throw Error('Cannot read news catalog');
  return JSON.parse(match[1]);
}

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

// The site owner selects topics in chat. Bind the release record to each
// selected revision and compare it with the real base, even if the baseline changes.
export function checkSelection(before, after, approvals) {
  const selected = changedStories(before, after);
  requireApproval(after, before, approvals);
  return selected;
}

export async function reviewPullRequest(event) {
  const pr = event.pull_request;
  const base = pr.base.sha;
  if (!/^[a-f0-9]{40}$/.test(base) || !Number.isSafeInteger(pr.number)) throw Error('Invalid PR metadata');
  const git = (...args) => execFileSync('git',args,{encoding:'utf8',maxBuffer:10_000_000});
  // Default Actions checkout has only the merge commit. Read the base as
  // text without executing code from the previous release.
  git('fetch','--no-tags','--depth=1','origin',base);
  const { approvals } = JSON.parse(readFileSync('tools/news-release.json','utf8'));
  checkSelection(articles(git('show',base+':app.js')),articles(readFileSync('app.js','utf8')),approvals);
}
