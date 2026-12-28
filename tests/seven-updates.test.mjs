import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { catalogue, pageContent } from '../app.js';
import { cities } from '../journey-tools.js';
import { countries, tabsForCountry } from '../country-data.js';
import { nextLinks } from '../news-reader.js';

test('Local services have three matched destinations and a unique city key',()=>{
  assert.equal(new Set(cities.map(c=>c.name)).size,cities.length);
  assert.ok(cities.length>=7);
  for(const city of cities){
    assert.equal(city.school.city,city.name);
    for(const url of [city.registration,city.transport,city.school.url])assert.equal(new URL(url).protocol,'https:');
  }
  for(const route of ['anmeldung','journey/newcomer','guide/newcomer'])
    assert.equal(pageContent(route).content.split('id="arrivalCity"').length,2);
});
test('Every return route gets one independent checklist and links to the other destinations',()=>{
  for(const c of countries){
    const route=tabsForCountry(c)[5][0];
    const html=pageContent(route).content;
    assert.equal(html.split('data-exit="exit:'+c.slug+':').length,7,route);
    assert.equal(html.split('class="card exit-plan"').length,2,route);
    const nav=html.match(/<nav aria-label="Change destination">(.*?)<\/nav>/s)[1];
    assert.equal(nav.split('<a ').length,countries.length);
    for(const [,raw] of nav.matchAll(/href="#([^"]+)"/g))assert.ok(catalogue.resolveRoute(raw),raw);
  }
});
test('Featured guides and both Opportunity Card next steps are reachable',()=>{
  const home=pageContent('overview').content;
  assert.ok(home.includes('Featured guides') && home.includes('#guide/opportunity-card'));
  const guide=pageContent('guide/opportunity-card').content;
  for(const route of ['budget','journey/newcomer'])assert.ok(guide.includes('href="#'+route+'"'));
});
test('All news recommendations resolve to built pages, even with no editorial route',()=>{
  const stories=JSON.parse(readFileSync('app.js','utf8').match(/const expatNews=(\[[\s\S]*?\n\]);/)[1]);
  for(const story of stories){
    const links=[...nextLinks(story).matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);
    assert.ok(links.length>=2,story.id);
    assert.equal(links.length,new Set(links).size);
    for(const route of links){
      const path=catalogue.resolveRoute(route)?.page.href;
      assert.ok(path && existsSync('.'+path+'index.html'),story.id+' '+route);
    }
  }
});
