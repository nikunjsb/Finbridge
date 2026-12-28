import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {basicAllowance} from '../retirement-depot.js';
import {pageContent,catalogue} from '../app.js';

test('2027 AV-Depot examples use annual tiers and cap the basic allowance',()=>{
  for(const [annual,grant] of [[0,0],[119,0],[120,60],[300,150],[360,180],[600,240],[1200,390],[1800,540],[2400,540]])
    assert.equal(basicAllowance(annual),grant);
  const guide=pageContent('guide/retirement').content;
  assert.ok(guide.includes('€840') && guide.includes('€750') && guide.includes('__95.html'));
});
test('all six pension routes and leaving checklists point at the same guide in the build and app',()=>{
  const routes=catalogue.pages.filter(p=>p.route.split('?')[0]==='guide/pension'||['guide/returnindia','journey/return','topic/living'].includes(p.route));
  assert.equal(routes.length,9);
  for(const p of routes)for(const text of [readFileSync('.'+p.href+'index.html','utf8'),pageContent(p.route).content]){
    assert.ok(text.includes('/guides/german-pension-and-retirement-planning/'),p.route);
  }
});
