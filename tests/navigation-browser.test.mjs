import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, extname, join } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const chrome=['/usr/bin/google-chrome','/opt/google/chrome/chrome','/usr/lib/chromium/chromium'].find(existsSync);
const root=new URL('../',import.meta.url).pathname;
const harness=`<!doctype html><meta charset="utf-8"><pre id="result">Starting</pre><iframe height="800"></iframe>
<script>
const frame=document.querySelector('iframe');
const result=document.querySelector('#result');
const wait=()=>new Promise(resolve=>setTimeout(resolve,50));
const check=(condition,label)=>{if(!condition)throw Error(label)};
async function openPage(path,width){
 frame.width=width;
 await new Promise(done=>{frame.onload=done;frame.src=path});
 await wait();
 const w=frame.contentWindow,d=w.document;
 check(d.querySelector('#atlasTopicNav'),'missing app navigation on '+path);
 check(d.querySelector('link[rel=canonical]').href==='https://atlas-everyday.com'+w.location.pathname,'wrong canonical on '+path);
 check(!w.location.hash,'old fragment on '+path);
 return [w,d];
}
async function checkAtlas(w,d,width){
 const panel=d.querySelector('#atlas-chat');
 const requests=[];
 const real=w.fetch.bind(w);
 w.fetch=async (url,options)=>{
   if(!String(url).includes('finbridge-ai.'))return real(url,options);
   const payload=JSON.parse(options.body);
   requests.push(payload);
   if(payload.question==='What documents should I bring for Anmeldung?'){
     return w.Response.json({ok:true,mode:'answer',answer:'Bring a utility bill and proof of health insurance.',sources:[
       {name:'Anmeldung',url:'https://atlas-everyday.com/guides/anmeldung/'}]});
   }
   if(payload.question==='What is the telc B1 exam fee?'){
     return w.Response.json({ok:true,mode:'excerpts',answer:'Find language exams.',sources:[
       {name:'German exams',url:'https://atlas-everyday.com/guides/german-exams/',summary:'Find language exams.'}]});
   }
   if(['What does it cost?','zxqunknown'].includes(payload.question)){
     return w.Response.json({ok:true,mode:'answer',answer:'No confirmed price is listed.',sources:[]});
   }
   if(requests.length>1)throw Error('offline');
   return w.Response.json({ok:true,mode:'answer',answer:'Compare online classes with your local VHS.',sources:[
     {name:'German courses',url:'https://atlas-everyday.com/guides/german-courses/'},
     {name:'Duplicate',url:'https://atlas-everyday.com/guides/german-courses/'},
     {name:'Unsafe',url:'javascript:void(0)'}]});
 };
 d.querySelector('#atlas-launch').click();
 const who=panel.querySelector('main select');
 who.value='2';who.dispatchEvent(new w.Event('change'));
 async function submit(query,local=false){
   const before=panel.querySelectorAll('article').length;
   panel.querySelector('textarea').value=query;
   panel.querySelectorAll('.atlas-actions button')[Number(local)].click();
   for(let i=0;i<60&&panel.querySelectorAll('article').length===before;i++)await wait();
   check(panel.querySelectorAll('article').length===before+1,'missing reply '+query);
   return panel.querySelector('article:last-child');
 }
 const answer=await submit('Where can I learn German for 200 euros?');
 check(requests[0]?.profile==='Student'&&requests[0]?.topic==='search','incorrect profile or forced topic');
 check(answer.querySelectorAll('a').length===1 && answer.querySelector('a').pathname==='/guides/german-courses/','unexpected static, unsafe or duplicate link');
 const local=await submit('salary calculator',true);
 check(local.querySelector('a').pathname==='/tools/german-net-salary-calculator/'&&requests.length===1,'local search called AI or opened calculator');
 const news=await submit('Latest news',true);
 check(news.querySelectorAll('a').length===5,'search pagination');
 news.querySelector('button').click();
 check(news.querySelectorAll('a').length===10,'more search results');
 const fallback=await submit('Anmeldung');
 check(requests.length===2&&requests[1].history.length===1,'private searches reached the Worker');
 check(fallback.querySelector('a').pathname==='/guides/anmeldung/'&&fallback.textContent.includes('AI is unavailable'),'offline fallback');
 const docs=await submit('What documents should I bring for Anmeldung?');
 check(docs.textContent.includes('Wohnungsgeberbestätigung')&&!docs.textContent.includes('utility bill'),'unsupported document list');
 const fee=await submit('What is the telc B1 exam fee?');
 check(fee.textContent.includes('confirmed fee')&&fee.textContent.includes('telc Deutsch B1')&&!fee.textContent.includes('€25'),'unrelated exam fee');
 const related=await submit('What does it cost?');
 check(related.textContent.includes('Related Atlas pages')&&related.querySelector('a').pathname==='/guides/german-exams/','missing independently matched guide');
 const unknown=await submit('zxqunknown');
 check(!unknown.querySelector('a'),'unmatched query inherited an unrelated link');
 check(panel.scrollWidth<=panel.clientWidth+1,'Ask Atlas overflow '+width);
 panel.close();
 w.fetch=real;
}
(async()=>{
 for(const width of [390,1280]){
  result.textContent='Salary '+width;
  const [w,d]=await openPage('/#topic/money/salary',width);
  check(w.location.pathname==='/tools/german-net-salary-calculator/','salary destination');
  const gross=d.querySelector('#salaryForm [name=gross]');
  check(gross&&!gross.disabled,'inactive salary form');
  gross.value='5000';
  gross.dispatchEvent(new w.Event('input',{bubbles:true}));
  const updated=()=>d.querySelector('#salaryToBudget:enabled')&&d.querySelector('#salaryResult .pay-gross')?.textContent.includes('5.000,00');
  for(let i=0;i<60&&!updated();i++)await wait();
  check(updated()&&d.querySelectorAll('.pay-bar span').length===4,'live salary breakdown '+width);
  check(Array.from(d.querySelectorAll('.pay-totals')).some(el=>{
    const rect=el.getBoundingClientRect();
    return rect.height>0&&rect.top<800&&el.querySelectorAll('strong').length===2;
  }),'missing visible salary summary '+width);
  check(d.querySelector('#salaryToBudget'),'no calculation '+d.querySelector('#salaryResult').textContent.slice(0,100));
  d.querySelector('#salaryToBudget').click();
  await wait();
  check(w.location.pathname==='/tools/monthly-budget-calculator-germany/','salary transfer');
  const link=d.querySelector('#pages-money a[href="/tools/german-net-salary-calculator/"]');
  check(link,'missing direct salary link');
  link.click();
  await wait();
  check(w.location.pathname==='/tools/german-net-salary-calculator/','tab link');
  w.history.back();
  await wait();
  check(w.location.pathname==='/tools/monthly-budget-calculator-germany/'&&d.querySelector('#financeAddForm'),'browser history');
  result.textContent='Ask Atlas '+width;
  await checkAtlas(w,d,width);
  const [g,doc]=await openPage('/#gold',width);
  check(g.location.pathname==='/guides/buying-gold-in-germany/'&&doc.querySelector('#goldScenario'),'gold bookmark');
  const [u,c]=await openPage('/guides/germany-uk/gold-and-customs/',width);
  check(c.querySelector('#content h1').textContent.includes('UK'),'country context');
  const policyLink=c.querySelector('footer a[href="/sources-and-updates/"]');
  check(policyLink,'missing footer policy link');
  policyLink.click();
  await wait();
  check(u.location.pathname==='/sources-and-updates/'&&c.querySelectorAll('.editorial-policy').length===1,'editorial policy');
  c.querySelector('.editorial-policy a[href="/feedback/?view=correction"]').click();
  await wait();
  check(c.querySelector('#feedbackForm [name=kind]')?.value==='Incorrect or unclear information','correction type');
  c.querySelector('footer summary').click();
  c.querySelector('footer a[href="/guides/german-courses/"]').click();
  await wait();
  check(c.querySelector('#courseMatches article')&&!c.querySelector('#languageGlossary'),'class finder');
  c.querySelector('#content a[href="/guides/german-english-financial-glossary/"]').click();
  await wait();
  check(c.querySelector('#languageQuery')&&!c.querySelector('#courseCity'),'glossary');
 }
 for(const width of [393,720,1024,1440]){
  const [w,d]=await openPage('/guides/living-in-germany/',width);
  const position=()=>Math.round(d.querySelector('#content h1').getBoundingClientRect().top+w.scrollY);
  const baseline=position();
  const labels=()=>Array.from(d.querySelectorAll('#pages-living a'),a=>a.textContent).join('|');
  const original=labels();
  const search=d.querySelector('#fbNavFilter');
  search.value='home insurance';
  search.dispatchEvent(new w.Event('input',{bubbles:true}));
  await wait();
  check(d.querySelector('#fbNavMatches a')?.pathname.includes('insurance-for-renters'),'home insurance search');
  search.value='';
  search.dispatchEvent(new w.Event('input',{bubbles:true}));
  const openMenu=()=>{if(width<=700)d.getElementById('fbMenuToggle').click()};
  openMenu();
  const start=w.location.href;
  d.querySelector('[aria-controls="pages-money"]').click();
  check(w.location.href===start && !d.querySelector('#pages-money').hidden && d.querySelector('#pages-living').hidden,'preview without navigating');
  d.querySelector('[aria-controls="pages-living"]').click();
  for(const name of ['German courses','Exams','Glossary','Health insurance']){
   if(width<=700&&!d.body.classList.contains('fb-mobile-nav-open'))openMenu();
   Array.from(d.querySelectorAll('#pages-living a')).find(a=>a.textContent===name).click();
   await wait();
   check(d.querySelector('#pages-living [aria-current]').textContent===name,'active '+name);
   check(!d.body.classList.contains('fb-mobile-nav-open'),'drawer still open');
   check(labels()===original && d.querySelector('#atlasTopicNav').dataset.section==='living','section changed on '+name);
   check(d.querySelector('#content h1 + .lead'),'intro displaced on '+name);
   check(Math.abs(baseline-position())<=1,'heading shifted on '+name+' '+width);
  }
  const nested=d.querySelector('#pages-living a[data-key="guide/housing"]');
  nested.click();
  await wait();
  check(d.querySelector('#atlasTopicNav').dataset.section==='living' && nested.closest('details').open && nested.getAttribute('aria-current')==='page','nested active guide '+width);
  const related=d.createElement('a');
  related.href='/tools/german-net-salary-calculator/';
  d.querySelector('#content').append(related);
  related.click();
  await wait();
  check(d.querySelector('#salaryForm') && d.querySelector('#atlasTopicNav').dataset.section==='living','canonical link lost parent '+width);
  w.history.back();
  await wait();
  check(nested.getAttribute('aria-current')==='page','back lost nested page '+width);
  await openPage('/guides/moving-to-germany/',width);
  const next=frame.contentDocument.querySelector('#content h1');
  check(Math.abs(baseline-next.getBoundingClientRect().top-frame.contentWindow.scrollY)<=1,'topic heading shift at '+width);
 }
 // Regress the shared header at laptop, wide desktop, tablet and phone sizes.
 for(const width of [320,390,701,768,1024,1280,1536,1920]){
  result.textContent='Header '+width;
  frame.width=width;
  await new Promise(done=>{frame.onload=done;frame.src='/news/'});
  await wait();
  const w=frame.contentWindow,d=w.document;
  const header=d.querySelector('header.top'), left=d.querySelector('.fb-header-left'), tools=d.querySelector('.top .tools');
  const location=d.querySelector('#fbLocationButton'), instagram=d.querySelector('.atlas-instagram-follow'), ticker=d.querySelector('.notice-strip');
  d.querySelector('#fbHeaderPlace').textContent=': Baden-Württemberg';
  const box=el=>el.getBoundingClientRect();
  check(w.getComputedStyle(location).whiteSpace==='nowrap','location wraps '+width);
  check(box(left).right<=box(tools).left+1,'page label overlaps tools '+width);
  check(box(location).right<=box(instagram).left+1,'location overlaps Instagram '+width);
  check(box(instagram).right<=box(header).right+1,'right edge overflows '+width);
  const logo=d.querySelector('.atlas-mobile-home');
  if(width<=700){
   check(box(logo).width>=44 && box(logo).height>=44,'home logo tap area '+width);
   check(box(d.querySelector('#fbMenuToggle')).right<=box(logo).left && box(logo).right<=box(tools).left,'home logo fit '+width);
  }else check(!box(logo).width,'mobile logo visible on desktop');
  if(width>1250){
   check(Math.abs(box(header).height-64)<=1,'desktop header height '+width);
   check(location.scrollWidth<=location.clientWidth+1,'location truncates on desktop '+width);
   check(box(left).right<=box(ticker).left+1 && box(ticker).right<=box(tools).left+1,'ticker overlaps desktop controls '+width);
  }else if(width>700){
   check(box(ticker).top>=Math.max(box(left).bottom,box(tools).bottom)-1,'ticker overlaps upper row '+width);
  }else{
   check(d.getElementById('content').nextElementSibling===ticker,'mobile ticker after content '+width);
   check(box(d.querySelector('#newsResults h2')).top<650,'news headline below first screen '+width);
   const filters=d.querySelector('.news-toggle');
   check(!box(d.getElementById('newsOptions')).height,'filters initially collapsed');
   filters.click();
   check(box(d.getElementById('newsOptions')).height>0,'expand filters');
   filters.click();
   check(!d.querySelector('#atlasMobileBack'),'redundant header Back button');
  }
  check(header.scrollWidth<=header.clientWidth+1,'header horizontal overflow '+width);
 }
 for(const width of [701,768,1440]){
  result.textContent='Country header '+width;
  const [w,d]=await openPage('/guides/germany-uk/gold-and-customs/',width);
  const left=d.querySelector('.fb-header-left').getBoundingClientRect(), tools=d.querySelector('.top .tools').getBoundingClientRect();
  check(left.right<=tools.left+1,'country picker overlaps location '+width);
 }
 for(const width of [390,1440]){
  for(const slug of ['renting-an-apartment-in-germany','german-exams','child-benefit-and-parental-benefits-germany','everyday-apps']){
   result.textContent='FAQ '+slug+' '+width;
   const [w,d]=await openPage('/guides/'+slug+'/',width);
   const rows=d.querySelectorAll('.guide-faqs details');
   check(rows.length>=2,'missing questions');
   for(const row of rows){
    const summary=row.querySelector('summary');
    summary.click();
    check(row.open && row.querySelector('p').offsetHeight>0,'answer hidden');
    check(row.scrollWidth<=row.clientWidth+1,'answer overflow');
    summary.click();
    check(!row.open,'answer did not close');
   }
  }
 }
 for(const width of [390,1440]){
   result.textContent='AV-Depot '+width;
   const [w,d]=await openPage('/guides/german-pension-and-retirement-planning/',width);
   const guide=d.querySelector('.av-guide');
   check(guide && guide.querySelectorAll('tbody tr').length===5,'AV examples missing');
   check(guide.scrollWidth<=guide.clientWidth+1,'AV examples overflow');
   guide.querySelector('summary').click();
   check(guide.querySelector('details').open,'provider questions hidden');
 }
 for(const width of [390,1440]){
   result.textContent='Opportunity Card '+width;
   const [w,d]=await openPage('/guides/opportunity-card/',width);
   const steps=d.querySelectorAll('[aria-label="Opportunity Card arrival checklist"] details');
   check(steps.length===4,'missing arrival steps');
   for(const step of steps){
    step.querySelector('summary').click();
    check(step.open && step.scrollWidth<=step.clientWidth+1,'arrival step overflow');
   }
 }
 result.textContent='OK';
})().catch(error=>{result.textContent+=' - '+error.message});
</script>`;

test('desktop and mobile salary, budget, history, gold, country pages, correction links and language tools in Chrome',{skip:!chrome&&'Chrome is unavailable on this machine'},async t=>{
 const profile=mkdtempSync(join(tmpdir(),'atlas-browser-'));
 const server=createServer((req,res)=>{
   if(req.url==='/test'){
     res.setHeader('content-type','text/html');
     return res.end(harness);
   }
   const pathname=new URL(req.url,'http://localhost').pathname;
   const file=resolve(root,'.'+pathname+(pathname.endsWith('/')?'index.html':''));
   if(!file.startsWith(root)||(!['.js','.css','.html','.geojson'].includes(extname(file))&&pathname!=='/atlas-search.json')||!existsSync(file)){
     res.writeHead(404);return res.end();
   }
   res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'");
   res.setHeader('content-type',({'.html':'text/html','.js':'text/javascript','.css':'text/css'}[extname(file)]||'application/json')+'; charset=utf-8');
   res.end(readFileSync(file));
 });
 t.after(()=>{server.close();rmSync(profile,{recursive:true,force:true})});
 await new Promise(done=>server.listen(0,'127.0.0.1',done));
 const {stdout}=await promisify(execFile)(chrome,['--headless','--disable-background-networking','--no-first-run','--user-data-dir='+profile,'--virtual-time-budget=20000','--dump-dom','http://127.0.0.1:'+server.address().port+'/test'],{timeout:45000});
 assert.equal(stdout.match(/<pre id="result">([^<]+)<\/pre>/)?.[1],'OK');
});
