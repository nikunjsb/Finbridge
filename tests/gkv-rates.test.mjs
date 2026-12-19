import test from 'node:test';
import assert from 'node:assert/strict';
import {funds, fundOptions, updateFund} from '../gkv-rates.js';

test('December directory contains each standard rate once, with separate agricultural rules',()=>{
  assert.equal(funds.length,91);
  assert.equal(new Set(funds.map(x=>x.id)).size,91);
  assert.match(fundOptions(),/disabled>SVLFG/);
  for(const plan of funds){
    assert.ok(plan.name&&plan.scope&&plan.rate>0&&plan.rate<6);
    if(plan.next!=null)assert.match(plan.source,/^https:\/\//);
  }
  assert.equal(funds.filter(x=>x.next!=null).length,18);
});

test('salary selection updates both years, labels estimates and preserves manual edits',()=>{
  const elements={fund:{value:'aok-hessen',dataset:{}},year:{value:'compare'},rate:{},nextRate:{}};
  const note={},form={elements,querySelector:()=>note};
  updateFund(form,'fund');
  assert.equal(elements.rate.value,'2.98');
  assert.equal(elements.nextRate.value,'3.18');
  elements.year.value='2027';
  updateFund(form,'year');
  assert.equal(elements.rate.value,'3.18');
  elements.rate.value='3.41';
  updateFund(form,'rate');
  updateFund(form);
  assert.equal(elements.rate.value,'3.41');
  elements.fund.value='barmer';
  updateFund(form,'fund');
  assert.equal(elements.rate.value,'3.29');
  assert.match(note.innerHTML,/barmer.de.*1 Jan 2027 · 3.29%/);
  elements.fund.value='bertelsmann-bkk';
  updateFund(form,'fund');
  assert.match(note.innerHTML,/unverified/);
  elements.year.value='2025';
  updateFund(form,'year');
  assert.equal(elements.rate.value,'');
});
