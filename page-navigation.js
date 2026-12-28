// Only registered app destinations are routes. Preserve local form anchors,
// downloads, external URLs and same-page accessibility links.
export function readFragment(hash,catalogue) {
  if(!hash.startsWith('#'))return;
  try {
    const raw=decodeURIComponent(hash.replace(/^#\/?/,''));
    const target=catalogue.resolveRoute(raw);
    if(target)return {raw,...target};
  } catch { /* malformed legacy bookmark */ }
}
export function staticLinks(html,catalogue) {
  return html.replace(/(\bhref=")(?:\.\/)?(#[^"]+)"/g,(match,attr,hash)=>{
    const target=readFragment(hash,catalogue);
    return target ? attr+target.href+'"' : match;
  });
}
export function installNavigation(catalogue, preferred, onNavigate) {
  // History changes must never move the base used by existing relative assets.
  const base=document.querySelector('base') || document.createElement('base');
  base.href=new URL('.',document.baseURI).href;
  if(!base.isConnected)document.head.append(base);

  const localLink='a[href^="#"]:not([download])';
  function prepare(link) {
    const href=link.getAttribute('href');
    if(!href?.startsWith('#'))return;
    const target=readFragment(href,catalogue);
    if(!target)return;
    link.dataset.route=target.raw;
    link.setAttribute('href',target.href);
  }
  function prepareTree(root) {
    if(root.nodeType!==1)return;
    if(root.matches(localLink))prepare(root);
    for(const a of root.querySelectorAll(localLink))prepare(a);
  }
  prepareTree(document.body);
  const observer=new MutationObserver(changes=>{
    for(const m of changes) {
      if(m.type==='attributes' && m.target.matches(localLink))prepare(m.target);
      for(const node of m.addedNodes)prepareTree(node);
    }
  });
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});

  const urlRoute=()=>catalogue.fromURL(new URL(location.href));
  const isArticle=page=>page.href.startsWith('/news/')&&page.href!=='/news/';
  function show(raw,mode='push',initial=false) {
    const target=catalogue.resolveRoute(raw);
    if(!target)return false;
    const {page,href}=target;
    const here=catalogue.paths.get(location.pathname.replace(/index\.html$/,''));
    if(mode==='push'){
      if(raw===document.body.dataset.page && !location.hash){
        if(raw==='overview')window.scrollTo({top:0,behavior:'instant'});
        return true;
      }
      history.replaceState({...history.state,atlasY:window.scrollY},'');
    }
    // Keep server-supplied article schema, headline artwork and dates together.
    if(mode==='push' && isArticle(page) && ['news','news/archive'].includes(here?.route)){
      // Only a direct list → story transition may use the previous history entry.
      try{sessionStorage.setItem('atlas.news.from',JSON.stringify([location.pathname,page.href]))}catch{}
    }
    if(here!==page && (isArticle(page)||here&&isArticle(here))){
      if(mode==='push')location.assign(raw==='overview'?'/?view=home':href); else location.replace(href);
      return true;
    }
    const saved=mode==='push'?{atlasBack:true}:history.state;
    const url=new URL(href,location.origin);
    if(mode==='replace'){
      for(const [name,value] of new URLSearchParams(location.search)){
        if(!['country','view'].includes(name))url.searchParams.append(name,value);
      }
    }
    if(mode==='replace' && !readFragment(location.hash,catalogue) && location.hash)url.hash=location.hash;
    if(mode!=='pop')history[mode+'State']({...saved,atlasRoute:raw},'',url);
    document.body.dataset.page=raw;
    const canonical='https://atlas-everyday.com'+page.href;
    const title=page.title+' | AtlasEveryday';
    document.title=title;
    document.querySelector('link[rel="canonical"]').href=canonical;
    const set=(selector,value)=>document.querySelector(selector)?.setAttribute('content',value);
    set('meta[name="description"]',page.description);
    set('meta[property="og:url"]',canonical);
    for(const field of ['title','description','image','image:alt']){
      if(isArticle(page) && field.startsWith('image'))continue;
      const news=page.route==='news';
      const value=field==='title'?title:field==='description'?page.description:field==='image'?
        'https://atlas-everyday.com/assets/social/'+(news?'news':'atlas-everyday')+'.png':
        news?'AtlasEveryday Germany expat updates':'AtlasEveryday — your guide to life in Germany';
      set('meta[property="og:'+field+'"]',value);
      set('meta[name="twitter:'+field+'"]',value);
    }
    const robots=document.querySelector('meta[name="robots"]');
    if(page.indexable)robots?.remove();
    else if(!robots)document.head.insertAdjacentHTML('beforeend','<meta name="robots" content="noindex">');
    if(!initial)onNavigate(mode==='pop');
    return true;
  }
  function restore(){
    const fragment=readFragment(location.hash,catalogue);
    if(fragment)return show(fragment.raw,'replace');
    const raw=history.state?.atlasRoute||urlRoute();
    if(raw && raw!==document.body.dataset.page)show(raw,'pop');
  }
  window.addEventListener('pageshow',event=>{
    if(!event.persisted && history.state?.atlasY && performance.getEntriesByType('navigation')[0]?.type==='back_forward')
      window.scrollTo({top:history.state.atlasY,behavior:'instant'});
  });
  window.addEventListener('popstate',restore);
  window.addEventListener('hashchange',restore);
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const link=event.target.closest('a[href]:not([target]):not([download])');
    if(!link)return;
    prepare(link);
    if(link.classList.contains('news-back') && document.referrer && history.length>1){
      try{
        const from=new URL(document.referrer);
        const pair=JSON.stringify([from.pathname,location.pathname]);
        if(from.origin===location.origin && from.pathname===link.pathname &&
           sessionStorage.getItem('atlas.news.from')===pair){
          event.preventDefault();
          history.back();
          return;
        }
      }catch{}
    }
    if(link.origin!==location.origin||link.hash)return;
    const raw=link.dataset.route || catalogue.fromURL(new URL(link.href));
    if(!raw || !catalogue.resolveRoute(raw))return;
    event.preventDefault();
    show(raw);
  });
  const old=readFragment(location.hash,catalogue);
  const entry=urlRoute()||document.body.dataset.page||'overview';
  const explicitHome=new URL(location.href).searchParams.get('view')==='home';
  const raw=old?.raw || history.state?.atlasRoute || (entry==='overview'&&!explicitHome&&!location.hash && catalogue.resolveRoute(preferred)?preferred:entry);
  show(raw,'replace',true);
  return show;
}
