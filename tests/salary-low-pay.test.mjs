import test from 'node:test';
import assert from 'node:assert/strict';
import {salaryReport,needsWageTax} from '../salary-options.js';
import {taxClassSocial2026} from '../financial-core.js';

const defaults={year:'2026',basis:'month',payments:12,rate:2.9,care:'none',state:'Berlin',nextRate:'',privateCost:0};
function report(gross,fields={}){
  const p={...defaults,gross,...fields};
  // Isolate insurance from the separate wage-tax module.
  return salaryReport(p,(year,annual,rate)=>({
    tax:{wage:0,church:0,solz:0,all:0},
    social:taxClassSocial2026(annual,p.state,rate,p.care,year)
  }),n=>n.toFixed(2));
}
test('monthly bands include both upper limits and follow the calculation year',()=>{
  for(const [year,limit] of [[2025,556],[2026,603],[2027,633]]){
    assert.match(report(limit,{year}).html,/· Minijob/);
    assert.match(report(limit+.01,{year}).html,/· Midijob/);
    assert.match(report(2000,{year}).html,/· Midijob/);
    assert.match(report(2000.01,{year}).html,/· Regular pay/);
  }
  assert.match(report(620,{year:'compare'}).html,/2026 · Midijob \/ 2027 · Minijob/);
  assert.throws(()=>report(0));
  assert.throws(()=>report(600,{christmas:500}),/category/);
  assert.throws(()=>report(1900,{payments:13}),/category/);
});
test('employee share and childless surcharge use separate contribution bases',()=>{
  assert.equal(report(1000).net.toFixed(2),'874.67');
  assert.equal(report(1800).net.toFixed(2),'1426.93');
  assert.equal(report(21600,{basis:'annual'}).net.toFixed(2),'1426.93');
  assert.equal(report(2000).net,1565);
  assert.equal(report(603.01).net.toFixed(2),'600.62');
  assert.equal(report(603.01,{care:'under23'}).net,603.01);
});
test('Minijob employee pension, minimum, tax and exemption',()=>{
  assert.equal(report(500).net,482);
  assert.equal(report(500,{miniEmployer:'home'}).net,432);
  assert.equal(report(500,{miniPension:'exempt'}).net,500);
  assert.equal(report(500,{miniTax:'employee'}).net,472);
  assert.equal(report(100).net.toFixed(2),'82.45');
  assert.equal(needsWageTax({...defaults,gross:500}),false);
  assert.equal(needsWageTax({...defaults,gross:500,miniTax:'class'}),true);
});
test('working students pay pension only and apprentices bypass the transition band',()=>{
  assert.equal(report(1000,{jobType:'student'}).net.toFixed(2),'947.14');
  assert.equal(report(3000,{jobType:'student'}).net,2721);
  assert.equal(report(325,{jobType:'apprentice'}).net,325);
  assert.equal(report(1000,{jobType:'apprentice',care:'under23'}).net,788.5);
});
test('quick totals match the report and exclude non-regular payments',()=>{
  const mini=report(500,{miniTax:'employee'});
  assert.match(mini.totals,/Monthly net<strong>472\.00/);
  assert.match(mini.totals,/Regular annual net<strong>5664\.00/);
  const extra=report(4000,{holiday:1000});
  assert.equal(extra.totals,report(4000).totals);
  assert.match(extra.html,/Annual gross incl. extras<\/th><td>49000\.00/);
  assert.match(report(620,{year:'compare'}).totals,/2027 Regular annual net/);
});
