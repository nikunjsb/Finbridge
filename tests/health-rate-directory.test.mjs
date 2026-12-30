import test from 'node:test';
import assert from 'node:assert/strict';
import { funds, rateDirectory, rateReference, updateFund } from '../gkv-rates.js';

test('public directory shows announced rates and links directly to insurer confirmations',()=>{
  const html=rateDirectory();
  for (const fund of funds) {
    assert.equal(html.includes('data-rate-id="'+fund.id+'"'), fund.next!==undefined);
    if (fund.next!==undefined) assert.ok(html.includes('href="'+fund.source+'"'));
  }
  assert.ok(!html.includes('data-compare'));
  assert.match(html,/2\.69%<\/b><small><a [^>]+>Insurer/);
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
    if(plan.evidence==='reported') assert.match(note.innerHTML,/Reported by a comparison service/);
    if(plan.next===undefined) assert.match(note.innerHTML,/unverified/);
  }
});

test('December 29 rate changes use the insurer as the evidence source',()=>{
 for(const [id,n,domain] of [['tk',2.69,'tk.de'],['kkh-kaufmannische-krankenkasse',3.78,'kkh.de'],['ikk-sudwest',3.87,'ikk-suedwest.de'],['bahn-bkk',3.10,'bahn-bkk.de'],['big-direkt-gesund',3.39,'big-direkt.de'],['pronova-bkk',3.60,'pronovabkk.de']]){
   const f=funds.find(x=>x.id===id);
   assert.equal(f.next,n);
   assert.equal(f.evidence,'confirmed');
   assert.equal(new URL(f.source).hostname,'www.'+domain);
 }
});
