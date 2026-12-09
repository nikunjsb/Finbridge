import { portalTopics } from './portal.js?v=ab5b261e76c3';

const escapeHTML=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// A topic's ordered tabs in portal.js drive both the header and the reading sequence.
let lastTopic;
export function renderTopicNavigation(route,{sections, articles, startPages}){
 const [page,id]=route.split("/");
 const home=t=>'topic/'+t.id;
 const belongs=t=>t.tabs.some(([key])=>key===route)||t.guides.includes(page==='guide'?id:null)
  ||[t.start,...t.steps,...t.tools].some(([key])=>key===route);
 const candidates=portalTopics.filter(belongs);
 const preferred=history.state?.atlasTopic||lastTopic;
 const group=sections.find(([key])=>key===page)?.[3];
 const fallback={'WORK & MONEY':'money','LIVING IN GERMANY':'living','CROSS-BORDER':'crossborder','START HERE':'moving'};
 const category=page==='guide'?articles.find(a=>a.id===id)?.cat:'';
 const byCategory={'Cross-border':'crossborder','Family':'family','German tax':'money','Investing':'money','Work':'money','Property':'money','Starting out':'moving','Immigration':'moving'};
 let topic=page==='topic'?portalTopics.find(t=>t.id===id):candidates.find(t=>t.id===preferred)||candidates[0];
 if(!topic&&!['overview','news','discover','topic'].includes(page)){
  const owner=byCategory[category]||(category?'living':page==='journey'?'moving':page==='term'?'living':fallback[group]);
  topic=portalTopics.find(t=>t.id===owner);
 }
 lastTopic=topic?.id;
 if(history.state?.atlasTopic!==lastTopic)history.replaceState({...history.state,atlasTopic:lastTopic},'');
 const currentTitle=startPages.get(route)||document.querySelector('#content h1')?.textContent||startPages.get(page)||'Overview';
 const link=(key,label)=>'<a href="#'+escapeHTML(key)+'"'+(key===route?' aria-current="page"':'')+'>'+escapeHTML(label)+'</a>';
 const tabs=topic?[[home(topic),'Overview'],...topic.tabs]:[];
 if(topic&&!tabs.some(([key])=>key===route))tabs.push([route,currentTitle]);
 const drawer=document.getElementById('atlasDrawerPages');
 drawer.hidden=!topic;
 drawer.innerHTML=topic?'<div class="navgroup">'+escapeHTML(topic.label)+'</div>'+tabs.map(([key,label])=>link(key,label)).join(''):'';
 const header=document.createElement('div');
 header.id='atlasTopicNav';
 document.getElementById('content').prepend(header);
 header.hidden=!topic;
 header.innerHTML=topic?'<nav class="atlas-topic-nav atlas-guide-tabs" aria-label="Pages in '+escapeHTML(topic.label)+'">'+tabs.map(([key,label])=>link(key,label)).join('')+'</nav><label class="atlas-mobile-pages"><span>Pages in '+escapeHTML(topic.label)+'</span><select>'+tabs.map(([key,label])=>'<option value="'+escapeHTML(key)+'"'+(key===route?' selected':'')+'>'+escapeHTML(label)+'</option>').join('')+'</select></label>':'';
 const select=header.querySelector('select');
 if(select)select.onchange=()=>location.assign(new URL('#'+select.value,document.baseURI));
 document.getElementById('breadcrumb').textContent=topic&&page!=='topic'?topic.label+' / '+currentTitle:currentTitle;
 const active=topic?home(topic):page;
 for(const anchor of document.querySelectorAll('#navigation a')){
  const selected=anchor.hash==='#'+active;
  anchor.classList.toggle('active',selected);
  if(selected)anchor.setAttribute('aria-current',active===route?'page':'location');else anchor.removeAttribute('aria-current');
 }
 const index=tabs.findIndex(([key])=>key===route);
 const controls=[];
 if(index>1)controls.push(link(tabs[index-1][0],'Previous · '+tabs[index-1][1]));
 if(index>=0&&index+1<tabs.length)controls.push(link(tabs[index+1][0],'Next · '+tabs[index+1][1]));
 if(topic&&page!=='topic')controls.push(link(home(topic),'Back to '+topic.label+' overview'));
 if(page==='news'&&id)controls.push(link('news','Back to news overview'));
 if(page!=='overview')controls.push(link('overview','Home'));
 document.getElementById('content').insertAdjacentHTML('beforeend','<div class="atlas-page-end"><nav aria-label="Page navigation">'+controls.join('')+'</nav><div class="fb-start-tools" id="fbStartPageTools" aria-label="Start page preference"></div></div>');
}
