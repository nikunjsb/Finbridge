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
  assert.equal(funds.filter(x=>x.next!=null).length,91);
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
  assert.equal(elements.rate.value,'3.20');
  assert.match(note.innerHTML,/1 Jan 2027 · 3.20%/);
  elements.year.value='2025';
  updateFund(form,'year');
  assert.equal(elements.rate.value,'');
});

test('January directory includes 89 active plans and two mapped historical names',()=>{
 const active=funds.filter(f=>!f.mergedInto);
 assert.equal(active.length,89);
 assert.ok(active.every(f=>f.next>0 && f.next<6));
 for(const [id,rate,next] of [['bkk-pfalz',3.9,3.5],['bkk-rieker-ricosta-weisser',4.2,2.48],['knappschaft',4.3,3.5],['bkk-firmus',2.18,2.48]]){
   const f=funds.find(x=>x.id===id);
   assert.equal(f.rate,rate);
   assert.equal(f.next,next);
   if(f.mergedInto)assert.equal(active.find(x=>x.name===f.mergedInto).next,next);
 }
});
