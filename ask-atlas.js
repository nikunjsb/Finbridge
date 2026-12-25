import { finbridgeAiEndpoint } from './ai-config.js?v=83a1eae01790';
import { checkEvidence } from './atlas-evidence.js?v=287aca4f27a2';
import { searchAtlas } from './atlas-search.js?v=f11107fb54ee';

const languages = ['English', 'Deutsch', 'हिन्दी'];
const profiles = [
  ['Choose your situation', 'Situation wählen', 'अपनी स्थिति चुनें'],
  ['New arrival', 'Neu in Deutschland', 'अभी जर्मनी आया हूँ'],
  ['Student', 'Studium', 'विद्यार्थी'],
  ['Employee', 'Angestellt', 'कर्मचारी'],
  ['Family', 'Familie', 'परिवार'],
  ['Job seeker', 'Arbeitssuche', 'नौकरी की तलाश']
];
const guides = {
  arrival: ['journey/newcomer','Arrival checklist','Ankunftscheckliste','आगमन चेकलिस्ट'],
  registration: ['anmeldung','Register my address','Wohnsitz anmelden','पता दर्ज करें'],
  jobs: ['guide/opportunity-card','Opportunity Card','Chancenkarte','अवसर कार्ड'],
  family: ['topic/family','Study & family','Studium und Familie','पढ़ाई और परिवार'],
  language: ['language/courses','Find German classes','Deutschkurse finden','जर्मन कोर्स'],
  tax: ['taxguide','Tax deductions','Steuerabzüge','कर कटौती'],
  salary: ['salary','Salary calculator','Gehaltsrechner','वेतन कैलकुलेटर'],
  budget: ['budget','Monthly budget','Monatsbudget','मासिक बजट'],
  taxclasses: ['taxclasses','Tax classes','Steuerklassen','टैक्स क्लास'],
  immigration: ['immigration','Residence permits','Aufenthaltstitel','निवास परमिट'],
  healthcare: ['healthcare','Medical qualifications','Berufsanerkennung','मेडिकल मान्यता'],
  doctor: ['healthaccess','Find a doctor','Arzt finden','डॉक्टर खोजें']
};
const paths = [
  ['registration','jobs'], ['arrival','registration'], ['family','language'],
  ['taxclasses','tax'], ['family','doctor'], ['jobs','language']
];
const suggestions = {
  immigration: ['How do I register my address?', 'Wie melde ich meinen Wohnsitz an?', 'मैं अपना पता कैसे दर्ज करूँ?'],
  tax: ['Which receipts should I keep?', 'Welche Belege brauche ich?', 'कौन सी रसीदें रखूँ?'],
  budget: ['How can I plan for moving costs?', 'Wie plane ich Umzugskosten?', 'शिफ्ट होने का बजट कैसे बनाऊँ?'],
  salary: ['What comes out of gross pay?', 'Was wird vom Brutto abgezogen?', 'सकल वेतन से क्या कटता है?'],
  taxclasses: ['How do tax classes work?', 'Wie funktionieren Steuerklassen?', 'टैक्स क्लास कैसे काम करती हैं?'],
  healthcare: ['How does recognition work?', 'Wie läuft die Anerkennung ab?', 'योग्यता की मान्यता कैसे मिलेगी?']
};

// These hints are only for shortcuts and aggregate reporting. They never
// select an answer, a reference or the next question's subject.
function shortcutFor(text) {
  if (/steuerklasse|tax class|टैक्स क्लास/i.test(text)) return 'taxclasses';
  if (/steuer|elster|finanzamt|tax|deduct|कर कटौती|टैक्स/i.test(text)) return 'tax';
  if (/salary|payroll|gehalt|gross|brutto|वेतन|सैलरी/i.test(text)) return 'salary';
  if (/budget|\brent\b|miete|expenses|बजट|किराया/i.test(text)) return 'budget';
  if (/approbation|berufserlaubnis|medical qualification|healthcare|मान्यता/i.test(text)) return 'healthcare';
  if (/visa|permit|residen|immigration|anmeld|register|blue card|aufenthalt|वीज़ा|पंजीकरण/i.test(text)) return 'immigration';
}

function amount(text) {
  const match = text.match(/\b\d{1,3}(?:[., ]\d{3})+(?:[.,]\d{1,2})?|\b\d+(?:[.,]\d{1,2})?/g) || [];
  const values = match.filter(n => !/^202[567]$/.test(n) && Number.parseFloat(n) >= 1);
  if (values.length !== 1) return '';
  const n = values[0].replace(/[., ](?=\d{3}(?:\D|$))/g,'').replace(',','.');
  return Number(n) > 6 ? n : '';
}

function deadlineLines(text) {
  return text.split(/\n+|(?<=[.!?])\s+(?=[A-ZÄÖÜ])/u)
    .filter(line => /frist|spätestens|innerhalb|fällig|bis zum|bis spätestens|termin|\d{1,2}[./]\d{1,2}[./]\d{2,4}|\d{1,2}\.\s*[a-zäöü]+\s+\d{4}/i.test(line));
}

async function generate(question, history, signal, options) {
  const payload = {topic:'search',question,history:history.slice(-3),...options};
  while (new Blob([JSON.stringify(payload)]).size > 3950 && payload.history.length) payload.history.shift();
  const response = await fetch(finbridgeAiEndpoint, {
    method:'POST', credentials:'omit', headers:{'Content-Type':'application/json'},
    body:JSON.stringify(payload), signal:AbortSignal.any([signal, AbortSignal.timeout(45000)])
  });
  const result = await response.json();
  if (!response.ok || !result.ok || !result.answer || !['answer','excerpts','clarify','letter'].includes(result.mode)) throw Error('AI unavailable');
  return result;
}

// Load the public index on demand. A search-only query stays in this browser.
let localIndex;
async function searchPages(text,history,signal,relatedOnly=false) {
  if(!localIndex) {
    const response=await fetch(new URL('./atlas-search.json',import.meta.url),{
      credentials:'omit',signal:AbortSignal.any([signal,AbortSignal.timeout(8000)])
    });
    if(!response.ok)throw Error('Search index unavailable');
    const data=await response.json();
    if(data?.version!==1||!Array.isArray(data.pages))throw Error('Unknown search index');
    localIndex=data;
  }
  const found=searchAtlas(localIndex,text,history);
  const pages=relatedOnly?found.pages.filter(p=>p.pinned || p.score>=60).slice(0,3):found.pages;
  return [
    ...pages.map(p=>({name:p.title,url:'https://atlas-everyday.com'+p.path,summary:p.summary})),
    ...(relatedOnly?[]:found.providers).map(p=>({name:p.name,url:p.url,summary:p.detail}))
  ];
}

export function mountAtlas({states, explainLetter, openCalculator, report}) {
  let language = 0, profile = 0, mode = 'chat', current = 'overview';
  const t = (...labels) => labels[language];
  const launcher = document.createElement('button');
  launcher.id = 'atlas-launch';
  launcher.type = 'button';
  launcher.textContent = '✦  Ask Atlas';
  launcher.setAttribute('aria-haspopup','dialog');
  const panel = document.createElement('dialog');
  panel.id = 'atlas-chat';
  panel.setAttribute('aria-labelledby','atlas-title');
  panel.innerHTML = '<header><strong id="atlas-title">✦ Ask Atlas</strong><select aria-label="Language"></select><button type="button" class="dismiss" aria-label="Close">×</button></header><main></main>';
  document.body.append(launcher,panel);
  const lang = panel.querySelector('select');
  languages.forEach((name,i)=>lang.add(new Option(name,i)));
  const body = panel.querySelector('main');
  const log = document.createElement('div');
  log.setAttribute('role','log');
  const history = [];
  let pending;
  function cancel() {
    pending?.abort();
    pending = null;
  }
  function reset() {
    cancel();
    history.length = 0;
    log.replaceChildren();
  }
  function node(parent, tag, text='', cls='') {
    const el = document.createElement(tag);
    el.textContent = text;
    el.className = cls;
    parent.append(el);
    return el;
  }
  function button(parent, label, action, cls='') {
    const el = node(parent,'button',label,cls);
    el.type='button';
    el.onclick=action;
    return el;
  }
  function guide(parent,key) {
    const [route,...names] = guides[key];
    const link = node(parent,'a',t(...names)+' ↗');
    link.href='#'+route;
    link.onclick=()=>panel.close();
  }
  function references(reply,sources,summaries,related) {
    const seen=new Set(), links=[];
    for(const source of sources) {
      try{
        const url=new URL(source.url);
        if(url.protocol!=='https:'||url.username||url.password||seen.has(url.href)||!source.name)continue;
        seen.add(url.href);
        links.push({...source,url:url.href});
      }catch{}
    }
    if(!links.length)return;
    if(!summaries)node(reply,'strong',related?t('Related Atlas pages','Passende Atlas-Seiten','संबंधित Atlas पेज'):t('References','Quellen','संदर्भ'),'atlas-references');
    let offset=0;
    function showNext() {
      const end=Math.min(offset+(summaries?5:3),links.length);
      for(;offset<end;offset++){
        const source=links[offset];
        const link=node(reply,'a',source.name+' ↗');
        link.href=source.url;
        link.target='_blank';
        link.rel='noopener noreferrer';
        if(summaries&&source.summary)node(reply,'small',source.summary);
      }
      if(offset<links.length){
        const more=button(reply,t('Show more','Weitere anzeigen','और दिखाएँ')+' ('+(links.length-offset)+')',()=>{
          more.remove();
          const previous=reply.lastElementChild;
          showNext();
          previous.nextElementSibling?.focus();
        },'plain');
      }
    }
    showNext();
  }
  function show(next) {
    cancel();
    mode=next;
    body.replaceChildren();
    panel.lang=['en','de','hi'][language];
    if(next!=='chat') button(body,'← '+t('Back to chat','Zum Chat','चैट पर वापस'),()=>show('chat'),'plain');
    if(next==='chat') chat();
    else if(next==='letter') letter();
    else calculator(next);
    body.scrollTop=0;
  }
  function open(next='chat') {
    if(mode!==next || !body.childElementCount) show(next);
    if(!panel.open) panel.showModal();
  }
  lang.onchange=()=>{
    language=Number(lang.value);
    const draft=body.querySelector('textarea')?.value;
    if(mode==='salary'||mode==='budget') {
      const fields=new FormData(body.querySelector('form'));
      show(mode);
      for(const [name,value] of fields) body.querySelector('form').elements[name].value=value;
    } else {
      show(mode);
      if(draft) body.querySelector('textarea').value=draft;
    }
  };
  launcher.onclick=()=>open(mode);
  panel.querySelector('.dismiss').onclick=()=>panel.close();
  window.addEventListener('hashchange',()=>panel.close());
  function chat() {
    node(body,'h2',t('Where can I help?', 'Wie kann ich helfen?', 'मैं कैसे मदद करूँ?'));
    const row=node(body,'div','','atlas-row');
    const who=node(row,'select');
    who.setAttribute('aria-label',t(...profiles[0]));
    profiles.forEach((labels,i)=>who.add(new Option(t(...labels),i)));
    who.value=profile;
    who.onchange=()=>{
      profile=Number(who.value);
      reset();
      show('chat');
    };
    button(row,t('Clear','Leeren','साफ़ करें'),()=>{reset();show('chat')},'plain');
    const pageTopic=shortcutFor(current) || ({'topic/money':'salary','topic/moving':'immigration',taxguide:'tax',taxplan:'tax',healthaccess:'healthcare'})[current];
    const suggested=pageTopic || ['immigration','immigration','budget','salary','taxclasses','immigration'][profile];
    const links=node(body,'div','','atlas-row');
    const keys=new Set([pageTopic,...paths[profile]]);
    for(const key of keys) if(key && !['salary','budget'].includes(key)) guide(links,key);
    const tasks=node(body,'div','','atlas-tasks');
    button(tasks,t('Explain a letter','Brief erklären','पत्र समझें'),()=>show('letter'));
    for(const key of ['salary','budget']) button(tasks,guides[key][language+1],()=>show(key));
    body.append(log);
    const form=node(body,'form');
    const question=node(form,'textarea');
    question.maxLength=580;
    question.required=true;
    question.rows=2;
    question.placeholder=t('Ask a question or search all Atlas pages…','Fragen oder alle Atlas-Seiten durchsuchen…','सवाल पूछें या Atlas पर खोजें…');
    question.setAttribute('aria-label',question.placeholder);
    const prompt=button(form,t(...suggestions[suggested]),()=>{
      question.value=prompt.textContent;
      question.focus();
    },'plain');
    form.prepend(prompt);
    node(form,'small',t('Ask Atlas sends your questions and situation to Cloudflare AI. Search stays on this device. Leave out private details.','Atlas sendet Fragen und Situation an Cloudflare AI. Die Suche bleibt auf diesem Gerät. Private Daten weglassen.','सवाल और स्थिति Cloudflare AI को भेजे जाते हैं। खोज इस डिवाइस पर रहती है। निजी जानकारी न दें।'));
    const actions=node(form,'div','','atlas-actions');
    const send=node(actions,'button',t('Ask Atlas','Atlas fragen','Atlas से पूछें'),'primary');
    const search=node(actions,'button',t('Search Atlas','Atlas durchsuchen','Atlas पर खोजें'));
    const status=node(form,'small');
    status.setAttribute('role','status');
    form.onsubmit=async e=>{
      e.preventDefault();
      const text=question.value.trim();
      if(!text || pending) return;
      const searchOnly=e.submitter===search;
      if(!searchOnly && /brief erklären|explain.*letter|पत्र समझ/i.test(text)) return show('letter');
      const money=amount(text.replace(/(?:class|klasse|क्लास)\s*[1-6]/ig,''));
      const pay=/salary|paycheck|gross|net pay|take.home|\bearn(?:ing|s)?\b|gehalt|brutto|वेतन|सैलरी/i.test(text);
      const budgeting=/budget|बजट/i.test(text);
      if(!searchOnly && (budgeting || pay) && (money || /^(?:(?:open|use|show) (?:the )?)?(?:(?:net )?salary calculator|budget calculator|plan my budget|gehaltsrechner|budgetrechner)$|berechne mein|गणना/i.test(text))) {
        const tool=budgeting?'budget':'salary';
        show(tool);
        const fields=body.querySelector('form').elements;
        if(tool==='budget'){
          if(/\brent\b|housing|miete|किराया/i.test(text)) fields.housing.value=money;
          else if(/net|income|netto|आय/i.test(text)) fields.income.value=money;
        }else fields.gross.value=money;
        if(tool==='salary'){
          const region=[...states].sort((a,b)=>b[0].length-a[0].length).find(([name,local])=>[local,name.split(' (')[0]].some(label=>text.toLowerCase().includes(label.toLowerCase())));
          if(region) fields.state.value=region[0];
          if(/annual|year|jahr|साल|वार्षिक/i.test(text)) fields.basis.value='annual';
          if(/month|monat|महीन|मासिक/i.test(text)) fields.basis.value='month';
          fields.taxClass.value=text.match(/(?:class|klasse|क्लास)\s*([1-6])/i)?.[1]||'';
        }
        return;
      }
      question.readOnly=true;
      const task=new AbortController();
      pending=task;
      send.disabled=search.disabled=true;
      status.textContent=t('Searching Atlas…','Atlas wird durchsucht…','Atlas पर खोज रहे हैं…');
      const topic=shortcutFor(text)||'overview';
      try {
        let result;
        if(!searchOnly){
          try{
            result=await generate(text,history,task.signal,{language:languages[language],profile:profile?profiles[profile][0]:''});
            // A page can answer the broader question even when it omits the
            // specific detail requested. Never present these as AI citations.
            if(result.mode==='answer' && !result.sources?.length){
              const matches=await searchPages(text,history,task.signal,true).catch(()=>[]);
              if(matches.length)result={...result,related:true,sources:matches};
            }
            result=await checkEvidence(result,text,history,language,task.signal);
          }catch{
            if(task.signal.aborted)return;
            report(topic,'error');
          }
        }
        if(!result){
          const sources=await searchPages(text,searchOnly?[]:history,task.signal);
          const heading=sources.length?t('Search results','Suchergebnisse','खोज परिणाम')+' ('+sources.length+')':
            t('No close match. Try a topic, place or German term.','Kein passender Treffer. Versuche ein Thema, einen Ort oder einen Begriff.','कोई मेल नहीं मिला। विषय, शहर या जर्मन शब्द से खोजें।');
          result={mode:'search',sources,answer:(searchOnly?'':t('AI is unavailable. ','KI ist nicht verfügbar. ','AI उपलब्ध नहीं है। '))+heading};
        }
        if(task.signal.aborted) return;
        if(!searchOnly){
          history.push({role:'user',content:text});
          if(history.length>3)history.shift();
        }
        node(log,'p',text,'mine');
        const reply=node(log,'article',result.answer);
        references(reply,result.sources||[],result.mode==='search',result.related);
        question.value='';
        status.textContent='';
        if(result.mode!=='search')report(topic,'success');
        reply.scrollIntoView({block:'start'});
      } catch {
        if(task.signal.aborted) return;
        status.textContent=t('Search is unavailable. Please try again.','Suche nicht verfügbar. Bitte erneut versuchen.','खोज उपलब्ध नहीं है। फिर कोशिश करें।');
      } finally {
        if(pending===task) pending=null;
        send.disabled=search.disabled=false;
        question.readOnly=false;
      }
    };
  }

  function calculator(key) {
    node(body,'h2',guides[key][language+1]);
    node(body,'small',t('Only on this device. Review all settings in the calculator before saving.','Nur auf diesem Gerät. Vor dem Speichern alle Einstellungen im Rechner prüfen.','सिर्फ़ इस डिवाइस पर। सेव करने से पहले कैलकुलेटर में सेटिंग जाँचें।'));
    const form=node(body,'form');
    function field(name,label,options) {
      const wrap=node(form,'label',label);
      const input=node(wrap,options?'select':'input');
      input.name=name;
      input.required=true;
      if(options){
        input.add(new Option('—',''));
        for(const [value,title] of options) input.add(new Option(title,value));
      }else{
        input.type='number';
        input.min='0.01';
        input.max='960000';
        input.step='0.01';
      }
      return input;
    }
    if(key==='salary') {
      field('gross',t('Gross pay (€)','Bruttogehalt (€)','सकल वेतन (€)'));
      field('basis',t('Pay period','Zeitraum','वेतन अवधि'),[['month',t('Monthly','Monatlich','मासिक')],['annual',t('Annual','Jährlich','वार्षिक')]]);
      field('taxClass',t('Tax class','Steuerklasse','टैक्स क्लास'),[1,2,3,4,5,6].map(n=>[n,n]));
      field('state',t('Federal state','Bundesland','राज्य'),states.map(([s])=>[s,s]));
      const rate=field('rate',t('Public insurer additional rate (%)','Zusatzbeitrag der Krankenkasse (%)','सार्वजनिक बीमा अतिरिक्त दर (%)'));
      rate.min='0';
      rate.max='10';
    }else{
      field('income',t('Monthly net income (€)','Monatsnetto (€)','मासिक शुद्ध आय (€)'));
      const housing=field('housing',t('Housing and utilities (€)','Warmmiete und Nebenkosten (€)','किराया और बिल (€)'));
      housing.min='0';
      housing.required=false;
    }
    node(form,'button',t('Review in calculator →','Im Rechner prüfen →','कैलकुलेटर में देखें →'),'primary');
    form.onsubmit=e=>{
      e.preventDefault();
      const values=Object.fromEntries(new FormData(form));
      if(values.housing==='') delete values.housing;
      panel.close();
      show('chat');
      openCalculator(key,values);
    };
  }

  function letter(){
    node(body,'h2',t('Explain a German letter','Brief verstehen','जर्मन पत्र समझें'));
    node(body,'small',t('Remove names, addresses, identifiers and private details. Scanning stays on your device.','Namen, Anschriften, Kennnummern und private Daten entfernen. Die Prüfung erfolgt lokal.','नाम, पता, पहचान संख्या और निजी जानकारी हटा दें। स्कैन डिवाइस पर होता है।'));
    const input=node(body,'textarea');
    input.rows=6;
    input.placeholder=t('Paste German text…','Brieftext einfügen…','जर्मन पाठ डालें…');
    input.setAttribute('aria-label',input.placeholder);
    const controls=node(body,'div','','atlas-row');
    const output=node(body,'div');
    output.setAttribute('aria-live','polite');
    input.oninput=()=>{cancel();output.replaceChildren()};
    button(controls,t('Scan locally','Lokal prüfen','स्थानीय स्कैन'),()=>{
      const text=input.value.trim();
      input.oninput();
      if(!text) return input.focus();
      node(output,'strong',t('Possible deadlines and dates','Mögliche Fristen und Termine','संभावित समय सीमा और तारीखें'));
      const lines=deadlineLines(text);
      node(output,'p',lines.join('\n')||t('No date recognised.','Kein Datum erkannt.','कोई तारीख नहीं मिली।'));
      node(output,'small',t('Check the original for all deadlines. Asking for an extension does not change a deadline automatically.','Alle Fristen im Original prüfen. Ein Antrag verlängert keine Frist automatisch.','मूल पत्र में समय सीमा जाँचें। अनुरोध से समय सीमा अपने आप नहीं बढ़ती।'));
      if(language===0) node(output,'section').innerHTML=explainLetter(text);
      else if(/nachweis|unterlagen|belege/i.test(text)) node(output,'p',t('','Unterlagen oder Belege werden erwähnt. Prüfen Sie, was genau verlangt wird.','दस्तावेज़ या प्रमाण का उल्लेख है। जाँचें कि क्या माँगा गया है।'));
      node(output,'h3',t('German reply draft','Antwortentwurf','जर्मन उत्तर का मसौदा'));
      const choice=node(output,'select');
      choice.setAttribute('aria-label',t('Reply type','Antwortart','उत्तर का प्रकार'));
      choice.add(new Option(t('Ask for clarification','Rückfrage','स्पष्टीकरण माँगें'),'clarify'));
      choice.add(new Option(t('Request more time','Fristverlängerung','अधिक समय माँगें'),'extend'));
      const draft=node(output,'textarea');
      draft.lang='de';
      draft.rows=8;
      draft.setAttribute('aria-label','Antwortentwurf');
      choice.onchange=()=>{
        let request='könnten Sie mir bitte erläutern, wie ich auf Ihr Schreiben reagieren soll?';
        if(/nachweis|unterlagen|belege/i.test(text)) request='welche Unterlagen benötigen Sie genau und auf welchem Weg kann ich diese einreichen?';
        else if(/zahlung|überweisen/i.test(text)) request='könnten Sie mir bitte erläutern, wie sich der genannte Betrag zusammensetzt?';
        if(choice.value==='extend') request='ich bitte um eine Fristverlängerung bis zum [Datum] aus folgendem Grund: [Grund]. Bitte bestätigen Sie mir schriftlich, ob Sie der Verlängerung zustimmen.';
        draft.value='Betreff: Ihr Schreiben vom [Datum] – [Aktenzeichen]\n\nSehr geehrte Damen und Herren,\n\n'+request+'\n\nMit freundlichen Grüßen\n[Name]';
      };
      choice.onchange();
      button(output,t('Copy draft','Entwurf kopieren','कॉपी करें'),async e=>{
        try {await navigator.clipboard.writeText(draft.value);e.target.textContent='✓ '+t('Copied','Kopiert','कॉपी हुआ')}
        catch {draft.focus();draft.select()}
      });
      const ai=node(output,'section');
      node(ai,'p',t('Optional • Send the entire redacted text above to Cloudflare AI for an explanation. Check each answer against the original.','Optional • Den gesamten bereinigten Text oben zur Erklärung an Cloudflare AI senden. Antworten mit dem Original vergleichen.','वैकल्पिक • ऊपर का पूरा संशोधित पाठ Cloudflare AI को समझाने के लिए भेजें। मूल से मिलाएँ।'));
      const result=node(ai,'div');
      const explain=button(ai,t('Send for AI explanation','Zur KI-Erklärung senden','AI से समझें'),async()=>{
        result.replaceChildren();
        const parts=[];
        let rest=text;
        while(rest.length>480) {
          const line=rest.slice(0,480);
          const boundary=Math.max(line.lastIndexOf('\n'),line.lastIndexOf('. '),line.lastIndexOf(' '));
          const end=boundary>260?boundary+1:480;
          parts.push(rest.slice(0,end));
          rest=rest.slice(end);
        }
        parts.push(rest);
        if(parts.length>9) {
          node(result,'p',t('Split this long letter into shorter sections.','Bitte den Brief in kürzere Abschnitte teilen.','पत्र को छोटे भागों में बाँटें।'));
          return;
        }
        const task=new AbortController();
        pending=task;
        explain.disabled=true;
        const progress=node(result,'p');
        try {
          for(const [i,part] of parts.entries()) {
            progress.textContent='… '+(i+1)+' / '+parts.length;
            const answer=await generate(part,[],task.signal,{language:languages[language],mode:'letter'});
            if(task.signal.aborted) return;
            const paragraph=node(result,'p',answer.answer);
            if(i===0) paragraph.scrollIntoView({block:'center'});
          }
          progress.remove();
        }catch{
          progress.textContent=t('Explanation incomplete. Try again later.','Erklärung unvollständig. Später erneut versuchen.','व्याख्या अधूरी है। बाद में प्रयास करें।');
        }finally{
          if(pending===task) pending=null;
          explain.disabled=false;
        }
      },'primary');
      output.scrollIntoView({block:'start'});
    },'primary');
    button(controls,t('Clear letter','Brief löschen','पत्र हटाएँ'),()=>show('letter'));
  }
  return {
    open,
    close:()=>panel.close(),
    setPage(route){
      if(route===current) return;
      current=route;
      if(mode==='chat' && !panel.open){
        const draft=body.querySelector('textarea')?.value;
        show('chat');
        if(draft) body.querySelector('textarea').value=draft;
      }
    }
  };
}
