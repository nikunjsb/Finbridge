import test from 'node:test';
import assert from 'node:assert/strict';
import { portalTopics } from '../portal.js';
import { contentRoute, navigationFor, readTopicRoute, topicHref } from '../topic-navigation.js';

const sections = [
  ['healthaccess', '', '', 'LIVING IN GERMANY'],
  ['salary', '', '', 'WORK & MONEY'],
  ['invest', '', '', 'WORK & MONEY'],
  ['budget', '', '', 'WORK & MONEY'],
  ['taxplan', '', '', 'WORK & MONEY'],
  ['settings', '', '', 'RESOURCES & SETTINGS']
];

for (const topic of portalTopics) {
  test(topic.label + ' retains its sidebar and ordered tabs through every page', () => {
    const home = 'topic/' + topic.id;
    const expected = [[home, 'Overview'], ...topic.tabs];
    for (const [key] of expected) {
      // Navigation must work in isolation too, with no previous page or browser state.
      const href = topicHref(topic, key);
      const { section, route } = readTopicRoute(href.slice(1));
      assert.equal(route, key);
      const nav = navigationFor(route, { section, sections });
      assert.equal(nav.topic.id, topic.id);
      assert.deepEqual(nav.tabs, expected);
      assert.equal(nav.active, key);
      assert.equal(nav.exact, true);
    }
    const children = [...topic.guides.map(id => 'guide/' + id), ...[topic.start, ...topic.steps, ...topic.tools].map(([key]) => key)];
    for (const route of children) {
      const nav = navigationFor(route, { section: topic.id, sections });
      assert.equal(nav.topic.id, topic.id);
      assert.deepEqual(nav.tabs, expected);
    }
  });
}

test('direct bookmarks prefer tab ownership over incidental recommendations', () => {
  for (const [key, owner] of Object.entries({budget:'money', salary:'money', propertyplan:'tools', invest:'tools', healthaccess:'living', anmeldung:'moving'})) {
    assert.equal(navigationFor(key, { sections }).topic.id, owner);
    assert.deepEqual(readTopicRoute(key), { route: key });
  }
  for (const key of ['overview', 'news', 'news/archive', 'discover', 'settings', 'topic/missing']) {
    assert.equal(navigationFor(key, { sections }), undefined);
  }
});

test('detail pages keep the parent tab without adding a title to the navigation', () => {
  for (const [section, route, parentTab, active] of [
    ['moving','immigration/stages','anmeldung','immigration'],
    ['moving','guide/opportunity-card','immigration','immigration'],
    ['moving','budget','unrelated','topic/moving'],
    ['living','language/glossary','everyday','language'],
    ['money','taxplan/finder','budget','taxplan/prepare'],
    ['family','taxplan/work','guide/benefits','taxplan/cases'],
    ['tools','taxclasses','salary','salary']
  ]) {
    const nav = navigationFor(route, { section, sections, parentTab });
    assert.equal(nav.active, active);
    assert.equal(nav.exact, false);
    assert.deepEqual(nav.tabs, navigationFor('topic/' + section).tabs);
  }
});

test('public entry paths and internal pages retain context, global exits and form anchors stay independent', () => {
  for (const [href, key] of [
    ['./tools/german-net-salary-calculator/', 'salary'],
    ['guides/opportunity-card/', 'guide/opportunity-card'],
    ['guides/anmeldung/', 'anmeldung'],
    ['elster-help/', 'taxplan/prepare'],
    ['guides/investments-income-tax/', 'invest/compare'],
    ['#journey/newcomer','journey/newcomer'],
    ['#taxplan/prepare', 'taxplan/prepare']
  ]) assert.equal(contentRoute(href, sections), key);
  for (const href of ['#overview','#topic/living','#news','#news/archive','#settings','#discover','#ppPurchase','https://example.com/']) {
    assert.equal(contentRoute(href, sections), undefined);
  }
});

test('language resources and German terms do not highlight classes by mistake',()=>{
  for (const [route,active] of [['language','language'],['term/Steuer-ID','language'],['language/letters','language'],['language/exams','language/exams'],['language/courses','language/courses']]){
    const nav=navigationFor(route,{section:'living',parentTab:'language/courses'});
    assert.equal(nav.active,active);
    assert.equal(nav.tabs.find(([key])=>key==='language')[1],'Glossary');
  }
});
