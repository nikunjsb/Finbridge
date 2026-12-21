import test from 'node:test';
import assert from 'node:assert/strict';
import { blueCardThresholds, contributionBases, yearGuide } from '../year-change.js';
import { payrollYears, taxClassSocial2026 } from '../financial-core.js';
import { salaryReport } from '../salary-options.js';

test('Blue Card thresholds use each year’s pension ceiling and retain cents',()=>{
  assert.deepEqual(blueCardThresholds(2026),{standard:50700,reduced:45934.20});
  assert.deepEqual(blueCardThresholds(2027),{standard:53100,reduced:48108.60});
  assert.ok(yearGuide.includes('€48,108.60'));
  assert.ok(yearGuide.includes('€45,934.20'));
});

test('monthly contribution bases and health insurance thresholds are distinct',()=>{
  assert.deepEqual(contributionBases(6500,2026),{health:5812.5,pension:6500});
  assert.deepEqual(contributionBases(6500,2027),{health:6375,pension:6500});
  assert.deepEqual(contributionBases(9500,2027),{health:6375,pension:8850});
  assert.deepEqual(contributionBases(0,2027),{health:0,pension:0});
  for (const bad of [NaN,-1,Infinity]) assert.throws(()=>contributionBases(bad,2027));
});

test('temporary tax year and 2027 care deductions are applied independently',()=>{
  assert.equal(payrollYears[2027].taxYear,2026);
  const cost=y=>taxClassSocial2026(48000,'Berlin',2.9,'none',y).care;
  assert.equal((cost(2027)-cost(2026))/12,12);
  assert.match(yearGuide,/still need parliamentary approval/);
  assert.match(yearGuide,/€259 to €267/);
  assert.match(yearGuide,/8 January .*26 January/);
  assert.match(yearGuide,/€66.80 a month/);
});

test('Minijob still uses 2% at the 2027 ceiling until the proposal is enacted',()=>{
  const p={gross:633,payments:12,year:'2027',miniTax:'employee',miniPension:'exempt'};
  const result=salaryReport(p,()=>assert.fail('wrong band'),String);
  assert.equal(result.net,620.34);
  assert.match(result.html,/proposed increase to 5%/);
});
