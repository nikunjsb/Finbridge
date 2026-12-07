import test from 'node:test';
import assert from 'node:assert/strict';
import { PAGE_FEEDBACK_KEY, feedbackPageKey, ratingPayload, readRatings, createRatingClient } from '../page-feedback.js';
import feedbackWorker from '../feedback-worker/src/index.js';
function storage(){const data=new Map();return {getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)};}
const input={page:'guide/anmeldung',title:'Address registration',vote:'up',reason:'',token:'test-only'};
test('public article and tool identities are stable and exclude private URLs and non-content pages',()=>{
  assert.equal(feedbackPageKey('#guide/anmeldung'),'guide/anmeldung');
  assert.equal(feedbackPageKey('salary'),'salary');
  assert.equal(feedbackPageKey('news/test-story'),'news/test-story');
  assert.equal(feedbackPageKey('immigration/blue-card'),'immigration');
  for(const key of ['news','news/archive','settings','privacy','feedback','overview','guide','unknown','guide/private?salary=100000','guide/x/y','https://example.org'])assert.equal(feedbackPageKey(key),'');
});
test('payload contains only the public page, rating, predefined reason and spam token',()=>{
  const p=ratingPayload({...input,vote:'down',reason:'outdated'});
  assert.match(p.details,/Page: guide\/anmeldung/);assert.match(p.details,/Information outdated/);
  assert.equal(p.consent,true);assert.equal(p.area,'Other');assert.ok(p.title.length<=100);
  assert.throws(()=>ratingPayload({...input,reason:'my bank account'}));
  assert.throws(()=>ratingPayload({...input,token:''}));
  assert.throws(()=>ratingPayload({...input,page:'overview'}));
  assert.throws(()=>ratingPayload({...input,reason:'missing'}));
});
test('saved ratings are accepted only for valid content routes and valid choices',()=>{
  const s=storage();s.setItem(PAGE_FEEDBACK_KEY,JSON.stringify({salary:{vote:'up',reason:''},privacy:{vote:'up',reason:''},budget:{vote:'bad',reason:''},tax:{vote:'down',reason:'outdated'}}));
  assert.deepEqual(Object.keys(readRatings(s)),['salary','tax']);
  s.setItem(PAGE_FEEDBACK_KEY,'not-json');assert.deepEqual(readRatings(s),{});
});
test('no transmission before sending; success is remembered per page and repeated votes are blocked',async()=>{
  const s=storage(),calls=[];const c=createRatingClient({storage:s,endpoint:'https://test.invalid/',fetchImpl:async(...a)=>{calls.push(a);return Response.json({ok:true},{status:201});}});
  assert.equal(c.get(input.page),null);assert.equal(calls.length,0);
  assert.equal(await c.send(input),true);assert.equal(await c.send(input),false);assert.equal(calls.length,1);
  assert.equal(calls[0][1].credentials,'omit');assert.equal(calls[0][1].referrerPolicy,'no-referrer');
  assert.equal(createRatingClient({storage:s,endpoint:'x'}).get(input.page).vote,'up');
  assert.equal(await c.send({...input,page:'budget'}),true);assert.equal(calls.length,2);
});
test('failed delivery is not remembered and can be retried',async()=>{
  const s=storage();let fail=true;const c=createRatingClient({storage:s,endpoint:'x',fetchImpl:async()=>Response.json({ok:!fail},{status:fail?503:201})});
  await assert.rejects(c.send(input));assert.equal(c.get(input.page),null);assert.equal(c.isPending(input.page),false);assert.equal(s.getItem(PAGE_FEEDBACK_KEY),null);
  fail=false;assert.equal(await c.send(input),true);
});
test('a concurrent second click cannot create a duplicate in-flight submission',async()=>{
  let release,calls=0;const c=createRatingClient({storage:storage(),endpoint:'x',fetchImpl:()=>{calls++;return new Promise(resolve=>release=()=>resolve(Response.json({ok:true})));}});
  const first=c.send(input);assert.equal(c.isPending(input.page),true);assert.equal(await c.send(input),false);assert.equal(calls,1);release();await first;
});
test('blocked browser storage retains session protection without breaking feedback',async()=>{
  const blocked={getItem(){throw Error('blocked');},setItem(){throw Error('full');}};
  const c=createRatingClient({storage:blocked,endpoint:'x',fetchImpl:async()=>Response.json({ok:true})});
  assert.equal(await c.send(input),true);assert.equal(await c.send(input),false);
});
test('both ratings and every reason are accepted by the existing unmodified private Worker',async t=>{
  const stored=[];t.mock.method(globalThis,'fetch',async(url,options)=>{
    if(String(url).includes('siteverify'))return Response.json({success:true});
    stored.push(JSON.parse(options.body));return Response.json({id:1},{status:201});
  });
  const env={GITHUB_TOKEN:'test-only',TURNSTILE_SECRET:'test-only',GITHUB_REPO:'test/private',ALLOWED_ORIGIN:'https://atlas-everyday.com'};
  for(const [vote,reason] of [['up',''],['down',''],['down','unclear'],['down','missing'],['down','outdated'],['down','broken']]){
    const body=ratingPayload({...input,vote,reason});
    const response=await feedbackWorker.fetch(new Request('https://worker.invalid/',{method:'POST',headers:{Origin:env.ALLOWED_ORIGIN,'Content-Type':'application/json'},body:JSON.stringify(body)}),env);
    assert.equal(response.status,201);
  }
  assert.equal(stored.length,6);assert.ok(stored.every(x=>x.title.startsWith('[FinBridge feedback] Page rating:')));
});
