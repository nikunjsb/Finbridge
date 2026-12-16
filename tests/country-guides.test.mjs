import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { countries, countryPage, countryHref, tabsForCountry, india } from '../country-data.js';
import { comparePayments, countrySearchMatches, publicCountryPages, renderCountryPage } from '../country-guides.js';
import { navigationFor, readTopicRoute, topicHref } from '../topic-navigation.js';
import { transferQuote } from '../tax-rules.js';

const labels = ['Overview', 'Money transfers', 'Bank accounts', 'Parent support', 'Tax residence', 'Moving back'];
const payment = { debit:1000, rateA:2, feeA:5, deductionA:10, rateB:1.98, feeB:0, deductionB:0 };

test('India keeps its existing pages and foreign accounts worksheet', () => {
  assert.deepEqual(tabsForCountry(india).map(([route]) => route), [
    'topic/crossborder', 'cross', 'guide/accounts', 'parentsguide', 'residency', 'journey/return'
  ]);
  assert.equal(transferQuote(1000, { rate:2, feeEUR:5, feeINR:10 }).received, comparePayments(india, payment).a);
});

for (const country of countries) {
  test(country.name + ' keeps the ordered tabs and sidebar through direct entry and switching countries', () => {
    const tabs = tabsForCountry(country);
    assert.deepEqual(tabs.map(([,label]) => label), labels);
    for (const [index,[key]] of tabs.entries()) {
      const link = countryHref(country,index);
      const { section, route } = readTopicRoute(link.slice(1));
      const nav = navigationFor(route, {section, parentTab:'salary'});
      assert.equal(nav.topic.id, 'crossborder');
      assert.equal(nav.country.slug, country.slug);
      assert.deepEqual(nav.tabs, tabs);
      assert.equal(nav.active, key);
      assert.equal(nav.exact, true);
      assert.equal(topicHref(nav.topic, nav.active), link);
      if (country.slug === 'india') continue;
      const page = countryPage(route);
      assert.equal(page.index, index);
      const html = renderCountryPage(page);
      assert.match(html, /<h1[ >]/);
      assert.match(html, /Official sources/);
      assert.match(html, /href="https:\/\//);
      assert.doesNotMatch(html, /undefined|\b(?:NRE|NRO|FCNR|INR|Indian)\b/);
      if (index === 1) assert.ok(html.includes('EUR → ' + country.currency));
      if (index > 1) assert.match(html, /abroad-checks/);
    }
  });

  test(country.currency + ' comparison handles both fees, ties and invalid inputs', () => {
    assert.deepEqual(comparePayments(country, payment), {a:1980, b:1980, difference:0, winner:''});
    assert.deepEqual(comparePayments(country, {...payment, deductionA:4.5}), {a:1985.5, b:1980, difference:5.5, winner:'A'});
    assert.equal(comparePayments(country, {...payment, rateB:2.1}).winner, 'B');
    for (const change of [{debit:0},{feeB:1000},{deductionA:2000},{feeA:-1},{rateA:''},{rateB:0},{rateB:Infinity}]) {
      assert.throws(() => comparePayments(country, {...payment,...change}));
    }
  });
}

test('public landing pages have canonical URLs and appear in the sitemap', () => {
  const load = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
  const sitemap = load('sitemap.xml');
  assert.equal(publicCountryPages.length, countries.length);
  for (const [path,route] of publicCountryPages) {
    const url = 'https://atlas-everyday.com/' + path + '/';
    const html = load(path + '/index.html');
    assert.ok(html.includes('data-page="' + route + '"'));
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'));
  }
});

test('search resolves country names, local terms and purposes without matching unrelated words', () => {
  for (const [query,target] of [
    ['brasil','brazil'], ['pix','brazil/transfers'], ['brazilian parents','brazil/support'],
    ['cpf','brazil/accounts'], ['saida definitiva','brazil/tax'], ['inss','brazil/return'],
    ['turkiye', 'turkiye'], ['turkey iban', 'turkiye/accounts'], ['uk tax return','uk/tax'],
    ['united kingdom isa','uk/accounts'], ['moving back to britain','uk/return'],
    ['send money to pakistan', 'pakistan/transfers'], ['roshan digital account','pakistan/accounts'],
    ['nepali parents','nepal/support'], ['nepal bank','nepal/accounts'], ['nro','guide/accounts']
  ]) assert.equal(countrySearchMatches(query)[0]?.id, 'topic/crossborder/' + target);
  for (const q of ['digital id', 'united states', 'try again', 'visa', 'ireland']) {
    assert.deepEqual(countrySearchMatches(q), []);
  }
});

import { selectedContext, detailTopics, detailHTML, guideAddress } from '../country-context.js';
test('country changes preserve the original section and topic for every specialised guide',()=>{
  for(const c of countries){
    for(const [route,index] of Object.entries(detailTopics)){
      const path='topic/money/'+route;
      const result=selectedContext(guideAddress(path,c).slice(1));
      assert.equal(result.base,path);
      assert.equal(result.country?.slug??'india',c.slug);
      const nav=navigationFor(route,{section:'crossborder',selectedCountry:c});
      assert.equal(nav.active,tabsForCountry(c)[index][0]);
      if(c.slug!=='india')assert.doesNotMatch(detailHTML(route,c),/\bindia(n)?\b|\bINR\b/i);
    }
    assert.equal(navigationFor('taxplan/parents',{section:'crossborder',selectedCountry:c}).active,tabsForCountry(c)[3][0]);
  }
  for(const raw of ['salary?country=brazil','guide/property?country=unknown','gold?country=<script>'])assert.deepEqual(selectedContext(raw),{base:raw});
});
