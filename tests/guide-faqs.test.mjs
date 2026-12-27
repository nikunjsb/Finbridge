import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { catalogue, pageContent } from '../app.js';
import { guideFaqs, renderGuideFaqs } from '../guide-faqs.js';

test('FAQ questions appear once in both published HTML and interactive pages', () => {
  const questions = new Set();
  for (const [route, rows] of Object.entries(guideFaqs)) {
    const page = catalogue.pages.find(p => p.route === route);
    assert.ok(page?.indexable,route);
    const html = readFileSync('.'+page.href+'index.html','utf8');
    const live = pageContent(route).content;
    const expected = renderGuideFaqs(route, s => s.replaceAll('&','&amp;').replaceAll("'",'&#39;'));
    for (const source of [html,live]) {
      assert.equal(source.split(expected).length,2,route);
    }
    for (const [q, a, url, label] of rows) {
      if (url) assert.ok(new URL(url).protocol === 'https:' && label, q);
      assert.ok(!questions.has(q) && a.length > 0, q);
      questions.add(q);
      for (const source of [html,live]) {
        const match = source.match(/<section class="card guide-faqs".*?<\/section>/s);
        assert.ok(match,route);
        const summaries = [...match[0].matchAll(/<summary>(.*?)<\/summary>/g)].map(m=>m[1].replaceAll('&amp;','&').replaceAll('&#39;',"'"));
        assert.equal(summaries.filter(s=>s===q).length,1,q);
      }
    }
  }
  assert.ok(questions.size >= 65);
});

import {searchAtlas} from '../atlas-search.js';
import index from '../atlas-search.json' with {type:'json'};
test('FAQ questions find their own answer in the local search index',()=>{
  for(const [route,rows] of Object.entries(guideFaqs)){
    const page=catalogue.pages.find(p=>p.route===route);
    for(const [question] of rows){
      assert.equal(searchAtlas(index,question).pages[0]?.path,page.href,question);
    }
  }
});
