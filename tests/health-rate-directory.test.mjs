import test from 'node:test';
import assert from 'node:assert/strict';
import { funds, rateDirectory, rateReference, updateFund } from '../gkv-rates.js';

test('public directory shows announced rates and marks TK as reported',()=>{
  const html=rateDirectory();
  for (const fund of funds) {
    assert.equal(html.includes('data-rate-id="'+fund.id+'"'), fund.next!==undefined);
    if (fund.next!==undefined) assert.ok(html.includes('href="'+fund.source+'"'));
  }
  assert.ok(!html.includes('data-compare'));
  assert.match(html,/2\.69%<\/b><small><a [^>]+>Reported/);
  assert.ok(html.includes('−0.19 pp'));
  assert.ok(html.includes('+0.20 pp'));
});

test('interactive directory lets readers choose any standard fund',()=>{
  const html=rateDirectory(true);
  assert.equal((html.match(/data-compare=/g)||[]).length, funds.length);
  assert.equal((html.match(/<td>Pending<\/td>/g)||[]).length, funds.filter(f=>!f.next).length);
  assert.ok(html.includes('Koenig &amp; Bauer'));
});

test('the salary form uses the same source labels and rates as the comparison',()=>{
  const elements={fund:{value:'',dataset:{}},year:{value:'compare'},rate:{},nextRate:{}};
  const note={},form={elements,querySelector:()=>note};
  for(const plan of funds){
    elements.fund.value=plan.id;
    updateFund(form,'fund');
    assert.equal(Number(elements.rate.value),plan.rate);
    assert.equal(Number(elements.nextRate.value),plan.next??plan.rate);
    assert.ok(note.innerHTML.includes(rateReference(plan)));
    if(plan.id==='tk') assert.match(note.innerHTML,/Reported by a comparison service/);
    if(plan.next===undefined) assert.match(note.innerHTML,/unverified/);
  }
});
