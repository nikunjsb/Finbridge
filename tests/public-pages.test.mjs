import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { catalogue,pageContent } from '../app.js';
import { readFragment,staticLinks } from '../page-navigation.js';
import { siteOrigin } from '../tools/social-metadata.mjs';

const read = path=>readFileSync(new URL('..'+path,import.meta.url),'utf8');

test('each public route has a unique canonical HTML page, discoverable in the directory and sitemap',()=>{
 const xml=read('/sitemap.xml');
 const entries=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 assert.equal(entries.length,new Set(entries).size);
 assert.deepEqual(entries.sort(),catalogue.pages.filter(p=>p.indexable).map(p=>siteOrigin+p.href).sort());
 const directory=read('/sitemap/index.html');
 const titles=new Set(),descriptions=new Set();
 for(const p of catalogue.pages){
   const url=siteOrigin+p.href;
   assert.equal(catalogue.resolveRoute(p.route).href,p.href);
   assert.equal(catalogue.fromURL(new URL(url)),p.route);
   assert.ok(directory.includes('href="'+p.href+'"'),p.href);
   const html=read(p.href+'index.html');
   assert.equal((html.match(/<h1[ >]/g)||[]).length,1,url);
   assert.ok(html.includes('rel="canonical" href="'+url+'"'),url);
   assert.equal(html.includes('content="noindex"'),!p.indexable);
   assert.ok(!titles.has(p.title),p.title);
   assert.ok(!descriptions.has(p.description),p.description);
   titles.add(p.title);descriptions.add(p.description);
   for(const [,link] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)){
     if(/^(?:https?:|mailto:|tel:)/.test(link))continue;
     if(link.startsWith('#')){
       assert.ok(['#content','#ppPurchase','#ppFinancing','#ppResult','#ppExplore'].includes(link),url+' '+link);
       assert.ok(html.includes('id="'+link.slice(1)+'"'));
       continue;
     }
     const target=new URL(link,siteOrigin);
     assert.ok(catalogue.paths.has(target.pathname)||target.pathname==='/impressum.html',url+' → '+link);
   }
 }
 assert.ok(read('/robots.txt').includes('Sitemap: '+siteOrigin+'/sitemap.xml'));
});
test('legacy links and section links resolve to the same primary URL, with no arbitrary redirects',()=>{
 for (const [hash,path] of [
  ['#salary','/tools/german-net-salary-calculator/'],['#topic/money/salary','/tools/german-net-salary-calculator/'],
  ['#topic/tools/salary','/tools/german-net-salary-calculator/'],['#gold','/guides/buying-gold-in-germany/'],
  ['#topic/crossborder/gold?country=uk','/guides/germany-uk/gold-and-customs/'],
  ['#topic/money/taxplan/prepare','/elster-help/'],['#term/Unterhaltserkl%C3%A4rung','/glossary/unterhaltserklaerung/'],
  ['#immigration/pr','/guides/german-residence-permits-and-citizenship/?view=pr'],
  ['#taxplan/parents?country=uk','/tools/parent-support-tax-deduction-germany/?country=uk']
 ]){
   assert.equal(readFragment(hash,catalogue)?.href,path,hash);
   assert.equal(catalogue.resolveRoute(catalogue.fromURL(new URL(path,siteOrigin))).href,path);
 }
 for(const bad of ['#content','#ppPurchase','#%zz','#//example.com','#salary?country=uk','#does-not-exist']){
   assert.equal(readFragment(bad,catalogue),undefined);
 }
});
test('every page can render without browser state and its navigation points to real files',()=>{
 for(const page of catalogue.pages){
  const html=staticLinks(pageContent(page.route).content,catalogue);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,page.route);
  for(const [,anchor] of html.matchAll(/href="#([^"]+)"/g))assert.match(anchor,/^pp(Purchase|Financing|Result|Explore)$/);
 }
 const salary=read('/tools/german-net-salary-calculator/index.html');
 assert.match(salary,/id="salaryForm"/);
 assert.match(salary,/Brutto Netto/);
 assert.match(read('/guides/buying-gold-in-germany/index.html'),/Indian customs/i);
});

test('news correction links open the existing feedback form with the correct category',()=>{
 const url=new URL('/feedback/?view=correction',siteOrigin);
 const route=catalogue.fromURL(url);
 assert.equal(route,'feedback/correction');
 assert.equal(catalogue.resolveRoute(route).href,url.pathname+url.search);
 const form=pageContent(route).content;
 assert.ok(form.includes('<option selected>Incorrect or unclear information</option>'));
 assert.ok(form.includes('<option selected>Other</option>'));
 assert.ok(!pageContent('feedback').content.includes('<option selected>Incorrect or unclear information</option>'));
});

test('the full editorial policy appears only on Sources, linked from every compact footer',()=>{
 for(const page of catalogue.pages){
   const html=read(page.href+'index.html');
   const footer=html.split('</div><footer><nav').at(-1);
   assert.ok(footer.includes('href="/sources-and-updates/"'),page.href);
   assert.ok(footer.includes('<summary>More guides</summary>'),page.href);
   for(const view of [html,pageContent(page.route).content]){
     assert.equal(view.split('AtlasEveryday uses AI to help').length-1,page.href==='/sources-and-updates/'?1:0,page.href);
   }
 }
});

test('the course finder and glossary have separate tools and links to each other',()=>{
 const courses='/guides/german-courses/',terms='/guides/german-english-financial-glossary/';
 for(const [path,id,otherId,other] of [[courses,'courseCity','languageSearchForm',terms],[terms,'languageSearchForm','courseCity',courses]]){
   const staticPage=read(path+'index.html').split('</div><footer><nav')[0];
   for(const html of [staticPage,pageContent(catalogue.paths.get(path).route).content]){
     assert.ok(html.includes('id="'+id+'"'));
     assert.ok(!html.includes('id="'+otherId+'"'));
     assert.ok(html.includes('href="'+other+'"'));
   }
 }
});
