// Local preview only. Never write into the site or the release ledger.
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { catalogue } from '../../app.js';
import { renderNews } from '../../news-reader.js';
import { staticLinks } from '../../page-navigation.js';
import { validateNews } from '../../tools/news-validation.mjs';
const read = path => readFileSync(new URL(path,import.meta.url),'utf8');
const {add,revise,reviewed}=JSON.parse(read('./2026-12-28.json'));
const current=JSON.parse(read('../../app.js').match(/const expatNews=(\[[\s\S]*?\n\]);/)[1]);
const released=add.every(item=>current.some(s=>s.id===item.id));
const revised=revise.map(({id,previousUpdate,changes})=>{
  const original=current.find(s=>s.id===id);
  if(released)return original;
  assert.equal(original.updatedAt,previousUpdate,'Review newer edits before applying a revision');
  return {...original,...changes,verified:reviewed};
});
const rows=[...add.map(item=>released?current.find(s=>s.id===item.id):({...item,verified:reviewed})),...revised];
const all=[...rows,...current.filter(item=>!rows.some(s=>s.id===item.id))];
// Supply the review date only to exercise the feed validator in memory.
validateNews(all.map(s=>({published:reviewed,...s})),reviewed);
for(const s of rows){
  assert(catalogue.resolveRoute(s.route.slice(1)),s.id);
  if(s.relatedStory)assert(all.some(other=>other.id===s.relatedStory));
}
const list=renderNews(all);
const html=rows.map(s=>{
  assert(list.includes('news/'+s.id+'/'));
  const article=staticLinks(renderNews(all,undefined,s.id),catalogue);
  assert(!article.includes('href="undefined"') && !article.includes('href="#'));
  return '<section id="'+s.id+'"><p><a href="#desk">Back to draft list</a></p>'+article.replace(/<a class="biglink news-back"[^>]+>.*?<\/a>/,'')+'</section>';
}).join('');
const preview='<main class="content" id="desk"><h1>AtlasEveryday · News draft</h1><p>28 December 2026 · Private review only</p><ol>'+rows.map(s=>'<li><a href="#'+s.id+'">'+s.title+'</a></li>').join('')+'</ol>'+html+'</main>';
console.log('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>News draft · 28 December</title><style>'+read('../../styles.css')+' main.content{margin:auto;max-width:980px;padding:20px}main>section{margin-block:3rem}</style>'+preview.replace(/href="\/?(?!https:|#)([^"]+)"/g,(_,p)=>'href="https://atlas-everyday.com/'+p.replace(/^\//,'')+'"')+'</html>');
