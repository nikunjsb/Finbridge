import { clean, passages, plain, tokens } from '../atlas-search.js';
import { classrooms, online } from '../german-courses.js';

// Index only the rendered public content. Never read a saved form or a visitor's records.
// Each posting packs the page number and 3 bits of field weight. Common terms are cheap
// to skip and the Worker never has to download hundreds of pages for one question.
export function buildAtlasIndex(documents) {
  const pages=[], questions=Object.create(null), terms=Object.create(null);
  const schools=[...classrooms,...online].map(({city='',name,url,detail})=>{
    const aliases=city.split(/[(),]/).map(plain).filter(Boolean);
    if(city==='Frankfurt am Main')aliases.push('frankfurt');
    if(city==='Nürnberg')aliases.push('nuernberg','nuremberg');
    if(city==='Munich (München)')aliases.push('muenchen');
    if(city==='Cologne (Köln)')aliases.push('koeln');
    return {city,name,url,detail,aliases:aliases.filter(v=>v!=='india')};
  });
  for (const {href:path,title,description,content} of documents) {
    const id=pages.push({path,title:clean(title),summary:clean(description)})-1;
    // Anchor a question to the page that actually renders its answer.
    const faq=content.match(/<section class="card guide-faqs"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
    for(const [,label] of faq.matchAll(/<summary>(.*?)<\/summary>/g)){
      const key=plain(clean(label));
      if(Object.hasOwn(questions,key))throw Error('Duplicate FAQ: '+key);
      questions[key]=id;
    }
    const weights=new Map();
    const add=(text,weight)=>{for(const t of tokens(text))weights.set(t,weight)};
    // Navigation hubs contain the titles of unrelated pages.
    if(!['/','/guides/','/tools/','/news/','/news-archive/','/sitemap/','/guides/german-english-financial-glossary/'].includes(path)){
      add(passages(content).join(' '),1);
    }
    if(path==='/guides/german-courses/')add(schools.map(x=>x.name+' '+x.city).join(' '),3);
    add(description,3);
    add(path.replace(/^\/(?:tools|guides|glossary|news)\//,''),5);
    add(title,7);
    for(const [word,weight] of weights) (terms[word]??=[]).push((id<<3)|weight);
  }
  return {version:1,pages,terms,schools,questions};
}
