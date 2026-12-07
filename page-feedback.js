// Explicit visitor feedback only. No page-view tracking or visitor identifiers.
export const PAGE_FEEDBACK_KEY = 'atlas-page-feedback-v1';
export const FEEDBACK_REASONS = Object.freeze({
  unclear: 'Information unclear', missing: 'Something missing',
  outdated: 'Information outdated', broken: 'Tool not working'
});
const pages = new Set(['anmeldung','guide','news','taxplan','moneycheck','parentsguide','tax','taxguide','taxclasses','salary','healthcompare','doublehousehold','budget','propertyplan','invest','everyday','healthaccess','healthcare','immigration','cross','gold','residency','journey','language','term']);
export function feedbackPageKey(route) {
  if (typeof route !== 'string') return '';
  const [page, id, extra] = route.replace(/^#\/?/, '').split('/');
  if (!pages.has(page) || extra !== undefined) return '';
  if (['guide','news','journey','term'].includes(page) && !id) return '';
  if (page === 'news' && id === 'archive') return '';
  if (id && !/^[a-z0-9][a-z0-9-]{0,99}$/.test(id)) return '';
  // Immigration sections are anchors within one guide, not separate articles.
  return page + (id && page !== 'immigration' ? '/' + id : '');
}
function ratingRecord(value) {
  return value && typeof value === 'object' && ['up','down'].includes(value.vote) &&
    (value.reason === '' || Object.hasOwn(FEEDBACK_REASONS, value.reason));
}
export function readRatings(storage) {
  try {
    const data = JSON.parse(storage?.getItem(PAGE_FEEDBACK_KEY) || '{}');
    if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
    return Object.fromEntries(Object.entries(data).filter(([key,value]) => feedbackPageKey(key) === key && ratingRecord(value)).slice(-500));
  } catch { return {}; }
}
export function ratingPayload({page,title,vote,reason='',token}) {
  if (!page || feedbackPageKey(page) !== page || !['up','down'].includes(vote) ||
      (reason && !Object.hasOwn(FEEDBACK_REASONS,reason)) || (vote === 'up' && reason) || !token) throw Error('Invalid page feedback.');
  // Never send the current URL, query parameters, financial inputs or free text.
  const name = String(title || page).replace(/[\r\n\u0000-\u001f]/g,' ').slice(0,70);
  return {
    kind: reason === 'broken' ? 'Bug / technical issue' : 'Incorrect or unclear information',
    area: 'Other', title: ('Page rating: ' + (vote === 'up' ? 'Helpful — ' : 'Not helpful — ') + name).slice(0,100),
    details: 'Page: ' + page + '\nRating: ' + (vote === 'up' ? 'Helpful' : 'Not helpful') +
      '\nReason: ' + (FEEDBACK_REASONS[reason] || 'Not specified'),
    benefit: 'Article/tool usefulness feedback. No contact details or visitor identifier collected.',
    consent: true, turnstileToken: token
  };
}
export function createRatingClient({storage, fetchImpl=globalThis.fetch, endpoint}) {
  const memory = new Map(), pending = new Set();
  const get = page => memory.get(page) || readRatings(storage)[page] || null;
  return {
    get, isPending: page => pending.has(page),
    async send(input) {
      const payload = ratingPayload(input);
      if (get(input.page) || pending.has(input.page)) return false;
      if (!endpoint) throw Error('Feedback is temporarily unavailable.');
      pending.add(input.page);
      const abort = new AbortController(), timer = setTimeout(()=>abort.abort(),15000);
      try {
        const response = await fetchImpl(endpoint, {method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
          headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:abort.signal});
        const result = await response.json();
        if (!response.ok || result.ok !== true) throw Error('Could not send feedback. Please try again.');
        const record = {vote:input.vote,reason:input.reason || ''};
        memory.set(input.page,record);
        try { storage?.setItem(PAGE_FEEDBACK_KEY,JSON.stringify({...readRatings(storage),[input.page]:record})); } catch { /* Session deduplication remains available. */ }
        return true;
      } finally { clearTimeout(timer); pending.delete(input.page); }
    }
  };
}
let client, cleanup = () => {};
export function clearPageFeedback() { cleanup(); cleanup = () => {}; }
function turnstileReady() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((resolve,reject) => {
    let script = document.getElementById('feedbackTurnstileScript');
    const timer = setTimeout(()=>reject(Error('Spam protection could not load. Check your connection and try again.')),15000);
    const loaded = () => {clearTimeout(timer);window.turnstile ? resolve(window.turnstile) : reject(Error('Spam protection is unavailable.'));};
    if (!script) {
      script = document.createElement('script');script.id='feedbackTurnstileScript';
      script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async=true;script.defer=true;
      script.addEventListener('load',loaded,{once:true});
      script.addEventListener('error',()=>{clearTimeout(timer);script.remove();reject(Error('Spam protection could not load. Please try again.'));},{once:true});
      document.head.appendChild(script);
    } else script.addEventListener('load',loaded,{once:true});
  });
}
export function mountPageFeedback({root,route,endpoint,siteKey}) {
  clearPageFeedback();
  const page = feedbackPageKey(route);
  if (!root || !page || !endpoint || !siteKey) return;
  if (!client) {let storage;try{storage=window.localStorage;}catch{}client=createRatingClient({storage,endpoint});}
  const section = document.createElement('section');section.className='page-feedback';
  section.setAttribute('aria-labelledby','pageFeedbackHeading');
  section.innerHTML='<div class="page-feedback-heading"><h2 id="pageFeedbackHeading">Was this helpful?</h2><p>Help us improve this page.</p></div>'+
    '<div class="page-feedback-votes"><button type="button" class="button secondary" data-page-vote="up" aria-pressed="false"><span aria-hidden="true">👍</span> Yes</button>'+
    '<button type="button" class="button secondary" data-page-vote="down" aria-pressed="false"><span aria-hidden="true">👎</span> Not really</button></div>'+
    '<div class="page-feedback-followup" hidden><label class="field">What could be better? (optional)<select id="pageFeedbackReason"><option value="">Prefer not to say</option>'+Object.entries(FEEDBACK_REASONS).map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('')+'</select></label><button type="button" class="button" data-page-send>Send feedback</button></div>'+
    '<p class="page-feedback-status" role="status" aria-live="polite"></p><div class="page-feedback-spam"></div>'+
    '<p class="page-feedback-privacy">Choosing Yes, or Send feedback, sends your choice and this page’s name privately through Cloudflare and GitHub after a spam check. No login or personal details. A browser record helps prevent repeat votes. <a href="#privacy">Privacy</a></p>';
  root.appendChild(section);
  const status=section.querySelector('[role="status"]'),followup=section.querySelector('.page-feedback-followup');
  const votes=[...section.querySelectorAll('[data-page-vote]')];
  let widget=null,active=true,busy=false,vote='',reason='';
  const title=root.querySelector('h1')?.textContent || page;
  const disable = yes => section.querySelectorAll('button,select').forEach(button=>button.disabled=yes);
  function showSaved() {
    const saved=client.get(page);if(!saved)return false;
    votes.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.pageVote===saved.vote)));
    followup.hidden=true;disable(true);status.textContent='Thanks for your feedback.';return true;
  }
  function removeWidget() {if(widget!==null&&window.turnstile){try{window.turnstile.remove(widget);}catch{}widget=null;}}
  async function sendWithToken(token) {
    if(!active)return;
    status.textContent='Sending your feedback…';
    try {await client.send({page,title,vote,reason,token});if(active)showSaved();}
    catch {if(active){status.textContent='Could not send feedback. Nothing has been marked as sent. Please try again.';disable(false);}}
    finally {busy=false;if(active)removeWidget();}
  }
  async function submit() {
    if(busy||client.isPending(page)||showSaved())return;
    busy=true;disable(true);status.textContent='Checking spam protection…';removeWidget();
    try {
      const api=await turnstileReady();if(!active)return;
      widget=api.render(section.querySelector('.page-feedback-spam'),{sitekey:siteKey,theme:'auto',
        callback:sendWithToken,'error-callback':()=>{if(active){busy=false;disable(false);status.textContent='Spam check failed. Please try again.';}},
        'expired-callback':()=>{if(active){busy=false;disable(false);status.textContent='Spam check expired. Please try again.';}},
        'timeout-callback':()=>{if(active){busy=false;disable(false);status.textContent='Spam check timed out. Please try again.';}}});
    } catch(error) {if(active){busy=false;disable(false);status.textContent=error.message;}}
  }
  section.addEventListener('click',e=>{
    const choice=e.target.closest('[data-page-vote]');
    if(choice&&!busy&&!client.get(page)) {
      vote=choice.dataset.pageVote;reason='';votes.forEach(button=>button.setAttribute('aria-pressed',String(button===choice)));
      followup.hidden=vote!=='down';status.textContent='';
      if(vote==='up')submit();else section.querySelector('select').focus();
    }
    if(e.target.closest('[data-page-send]')&&vote==='down') {reason=section.querySelector('select').value;submit();}
  });
  showSaved();
  if(client.isPending(page)){disable(true);status.textContent='Your feedback is still sending. Revisit this page shortly.';}
  cleanup=()=>{active=false;removeWidget();};
}
