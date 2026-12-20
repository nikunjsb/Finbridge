import {createHash} from 'node:crypto';

const day = date => new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin'}).format(date);
const key = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const legacy = new Set(['annualtax2026committee-vote','childcare2026-bundestag','drivingreform2026-vote']);
export const revision = item => createHash('sha256').update(JSON.stringify(item)).digest('hex');

export function validateNews(items, today=day(new Date())) {
  if (!items.length) throw Error('Empty news feed');
  const ids=new Set(), titles=new Set(), summaries=new Set();
  for(const item of items){
    const fail = reason => { throw Error(item.id+' / '+reason); };
    for(const field of ['id','title','summary','url','category','status','published'])
      if(typeof item[field]!=='string'||!item[field].trim()) fail('Missing '+field);
    if(!/^[a-z0-9-]+$/.test(item.id)||ids.has(item.id)) fail('Invalid or duplicate ID');
    ids.add(item.id);
    for(const source of [item,...(item.moreSources??[])])
      if(typeof source.url!=='string'||new URL(source.url).protocol!=='https:') fail('Invalid evidence URL');
    const title=key(item.title), summary=key(item.summary);
    if(!title||!summary||titles.has(title)||summaries.has(summary)) fail('Duplicate or empty story');
    titles.add(title); summaries.add(summary);
    if(item.supersededBy&&!items.some(x=>x.id===item.supersededBy&&!x.archived&&!x.supersededBy))
      fail('Missing current successor');
    const check = value => {
      if(!/^\d{4}-\d\d-\d\d$/.test(value)||!Number.isFinite(Date.parse(value))||
         new Date(value).toISOString().slice(0,10)!==value||value>today) fail('Invalid date '+value);
    };
    check(item.published);
    if(legacy.has(item.id)&&item.supersededBy&&!item.verified) continue;
    if(!item.sourceName?.trim()) fail('Missing source name');
    check(item.verified);
    for(const field of ['published','sourcePublished']){
      if(item[field]===undefined) continue;
      check(item[field]);
      if(item[field]>item.verified) fail(field+' after verification');
    }
    for(const field of ['publishedAt','updatedAt']){
      if(item[field]===undefined)continue;
      if(!/^\d{4}-\d\d-\d\dT.*(Z|[+-]\d\d:\d\d)$/.test(item[field])) fail('Invalid timestamp');
      check(item[field].slice(0,10));
      const stamp=day(new Date(item[field]));
      if((field==='publishedAt'&&stamp!==item.published)||stamp>item.verified||stamp<item.published) fail(field+' outside review period');
    }
  }
}

// Supply approvals only from a protected, editor-controlled release step.
export function requireApproval(items, previous, approvals=[]) {
  checkRelease(items,Object.fromEntries(previous.map(x=>[x.id,revision(x)])),approvals);
}

export function checkRelease(items, published, approvals=[]) {
  const prior=new Map(Object.entries(published));
  for (const item of items) {
    if(prior.get(item.id)===revision(item))continue;
    if(!item.verified||!item.sourceName?.trim()||!approvals.some(a=>a.id===item.id&&
        a.revision===revision(item)&&a.editor?.trim()&&a.decision==='approved'))
      throw Error('Editor approval required for '+item.id);
  }
  if([...prior.keys()].some(id=>!items.some(y=>y.id===id))) throw Error('Archive instead of deleting a story');
}
