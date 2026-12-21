import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { withNewsSchema } from '../tools/news-schema.mjs';
import { siteOrigin } from '../tools/social-metadata.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const stories = JSON.parse(read('app.js').match(/const expatNews=(\[[\s\S]*?\n\]);/)[1]);
function schema(html) {
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(nodes.length, 1);
  return JSON.parse(nodes[0][1]);
}

test('all news editions have one NewsArticle matching the public URL, dates and image', () => {
  for (const story of stories) {
    const path = 'news/' + story.id + '/';
    const html = read(path + 'index.html');
    const article = schema(html);
    assert.equal(article['@context'], 'https://schema.org');
    assert.equal(article['@type'], 'NewsArticle');
    assert.equal(article.url, siteOrigin + '/' + path);
    assert.equal(article.mainEntityOfPage['@id'], article.url);
    assert.equal(article.headline, story.title);
    assert.equal(article.description, story.summary);
    assert.equal(article.publisher.name, 'AtlasEveryday');
    assert.equal(article.author.name, 'AtlasEveryday');
    assert.deepEqual(article.image, [html.match(/<meta property="og:image" content="([^"]+)"/)[1]]);
    assert.equal(article.datePublished, story.publishedAt || story.published);
    const history = stories.filter(x => x.supersededBy === story.id).map(x => x.supersededOn).sort();
    assert.equal(article.dateModified, story.updatedAt || history.at(-1));
  }
  for (const page of ['news/index.html', 'index.html', 'guides/germany-2027/index.html']) {
    assert.ok(!read(page).includes('"@type":"NewsArticle"'));
  }
});

test('JSON-LD keeps special characters inert and never uses a verification date as a revision', () => {
  const story = { id: 'test', title: 'Cost $& and $1', summary: '</script><b>Text</b> & "quotes"' };
  const page = '<title>News</title><link rel="canonical" href="' + siteOrigin + '/news/test/"/>' +
    '<meta property="og:image" content="' + siteOrigin + '/assets/social/news.png"/>' +
    '<dl class="news-dates"><dt>First published on AtlasEveryday</dt><dd><time datetime="2026-01-02">2 January 2026</time></dd>' +
    '<dt>Last verified</dt><dd><time datetime="2026-12-20">20 December 2026</time></dd></dl>';
  const output = withNewsSchema(page, story);
  assert.ok(!output.includes('<b>Text</b>'));
  const article = schema(output);
  assert.equal(article.headline, story.title);
  assert.equal(article.description, story.summary);
  assert.ok(!('dateModified' in article));
});
