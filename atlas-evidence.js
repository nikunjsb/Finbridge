// Read the cited public article when an answer needs a document checklist
// or the Worker supplied only a short description. Never fetch model URLs.
import { EXAM, plain, tokens, passages } from './atlas-search.js?v=f11107fb54ee';

const documentWords=/\b(documents?|documentation|paperwork|proof|passport|identity card|forms?|bring|utility bill|rental (?:contract|agreement)|landlord confirmation|wohnungsgeberbestatigung|nachweise?|unterlagen|dokumente?|mitbringen|reisepass)\b|दस्तावेज|प्रमाण|पासपोर्ट/i;
const extraProof=/\b(utility bills?|lease agreement|rental (?:agreement|contract)|proof of (?:health )?insurance|health insurance|bank statements?|birth certificates?|payslips?|mietvertrag|krankenversicherung|stromrechnung)\b/gi;
const sourceName=['From the AtlasEveryday guide','Aus dem AtlasEveryday-Ratgeber (Englisch)','AtlasEveryday गाइड से (अंग्रेज़ी में)'];
const noList=['Check the document list with the responsible office before your appointment.','Prüfe vor deinem Termin die Unterlagenliste der zuständigen Stelle.','अपॉइंटमेंट से पहले संबंधित कार्यालय से दस्तावेज़ों की सूची जाँचें।'];
const noPrice=['The guide does not list a confirmed fee for this exam. Ask your chosen test centre for the full price before booking.','Für diese Prüfung nennt der Ratgeber keine bestätigte Gebühr. Frage vor der Buchung beim Prüfungszentrum nach dem Gesamtpreis.','इस परीक्षा का पक्का शुल्क गाइड में नहीं दिया गया है। बुक करने से पहले केंद्र से कुल शुल्क पूछें।'];

function citedPath(source){
  try{
    const url=new URL(source.url);
    if(url.origin==='https://atlas-everyday.com' && /^\/(?:(?:guides|tools|glossary|news)\/[a-z0-9-]+(?:\/[a-z0-9-]+)?|elster-help)\/$/.test(url.pathname))return url.pathname;
  }catch{}
}

// Prefer complete, published sentences. A matching checklist keeps its own
// order so conditions and exceptions stay next to the instructions.
function relevantLines(content,query,docs){
  const words=new Set(tokens(query));
  const levels=plain(query).match(/\b[abc][12]\b/g)||[];
  const candidates=passages(content).map(line=>line.replace(/ +([.,?!])/g,'$1')).filter(line=>
    line.length>=34 && line.length<=640 && /[.?!]$/.test(line) &&
    !/[↗→]|^Enable JavaScript|^Website last updated|\b(?:selected schools below|click here)\b/i.test(line) &&
    (!levels.length || !/\b[ABC][12]\b/.test(line) || levels.some(level=>plain(line).includes(level))));
  const ranked=candidates.map((line,i)=>{
    const matches=tokens(line).filter(w=>words.has(w)).length;
    const score=matches*4+(docs&&documentWords.test(plain(line))?12:0)+(i<2?1:0)+(line.length>95?1:0);
    return {i,score,line};
  });
  return ranked.filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,docs?4:3)
    .sort((a,b)=>a.i-b.i).map(item=>item.line);
}

export async function checkEvidence(result,question,history,language,signal) {
  if(!['answer','excerpts'].includes(result.mode))return result;
  const ref=result.sources?.find(citedPath);
  const path=citedPath(ref);
  if(!path)return result;
  const q=plain(question);
  const isList=documentWords.test(q) || documentWords.test(plain(result.answer)) || !!plain(result.answer).match(extraProof);
  const registration=path==='/guides/anmeldung/' && isList;
  const missingDetail=result.mode==='excerpts' && !!ref.summary && result.answer.includes(ref.summary);
  const mentions=plain(result.answer).match(extraProof)||[];
  if(!registration&&!missingDetail&&!(isList&&mentions.length))return result;
  const safeResult=()=>({...result,mode:'excerpts',answer:noList[language]});
  try{
    const response=await fetch(new URL(path,import.meta.url),{
      credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',
      signal:AbortSignal.any([signal,AbortSignal.timeout(3500)])
    });
    if(!response.ok)throw Error('article unavailable');
    const html=await response.text();
    let content=html.match(/<div\b[^>]*\bid=["']content["'][^>]*>([\s\S]*?)<\/div>\s*<footer\b/i)?.[1];
    if(!content)throw Error('missing article');
    const evidenceText=plain(passages(content).join(' '));
    const unsupported=isList && mentions.some(term=>!evidenceText.includes(term));
    if(!registration&&!missingDetail&&!unsupported)return result;

    // A follow-up asking about a charge needs the exam or service mentioned
    // previously. Avoid borrowing fees from a different section of the page.
    const fee=/\b(costs?|prices?|fees?|how much|kosten|kostet|preis|gebuhr)\b|शुल्क|कीमत/.test(q);
    const previous=history.filter(m=>m.role==='user').at(-1)?.content||'';
    const query=fee && tokens(q).filter(w=>w!=='fee').length===0?previous+' '+question:question;
    const civic=/einbue?rgerungstest|citizenship (?:test|exam)|leben in deutschland|lid test/.test(plain(query));
    if(path===EXAM&&!civic)content=content.split(/<h2[^>]*>\s*Citizenship/i)[0];
    const lines=relevantLines(content,query,isList);
    if(!lines.length)return registration||unsupported?safeResult():result;
    const intro=path===EXAM && fee && !civic && !/[€£$]|\bEUR\b/.test(content)?noPrice[language]:sourceName[language];
    return {...result,mode:'excerpts',answer:[intro,...lines].join('\n\n'),sources:[ref,...result.sources.filter(s=>s!==ref && !citedPath(s))]};
  }catch{
    if(signal.aborted)throw signal.reason;
    return registration?safeResult():result;
  }
}
