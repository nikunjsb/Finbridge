import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogue, pageContent } from '../app.js';
import { guideSubject } from '../guide-subjects.js';
import { portalTopics } from '../portal.js';

test('each guide has a display subject independent of its search category',()=>{
  const ids=new Set(catalogue.pages.filter(p=>p.route.startsWith('guide/')).map(p=>p.route.split('/')[1].split('?')[0]));
  for(const t of portalTopics)for(const id of t.guides)ids.add(id);
  for(const id of ids){
    const subject=guideSubject(id);
    assert.ok(subject?.label && subject.icon && subject.tone,id);
    assert.notEqual(subject.label,'German tax',id);
  }
});
test('family cards show the correct subjects and keep their art across topics',()=>{
  const cards=route=>[...pageContent(route).content.matchAll(/class="atlas-guide-card" href="#guide\/([^"]+)"><div class="atlas-guide-art ([^"]+)">([\s\S]*?)<span>(.*?)<\/span>/g)].map(([,id,tone,svg,label])=>({id,tone,svg,label}));
  const family=cards('topic/family');
  for(const [id,label,icon] of [['training','Education','book'],['familytax','Family','family'],['benefits','Benefits','family'],['insurance-tax','Insurance','shield'],['arrival-tax','Tax returns','receipt']]){
    assert.equal(family.find(c=>c.id===id)?.label,label);
    assert.equal(guideSubject(id).icon,icon);
    assert.ok(pageContent('guide/'+id).content.includes('>'+label.toUpperCase()+'</div>'));
  }
  const seen=new Map();
  for(const route of ['overview',...portalTopics.map(t=>'topic/'+t.id)]){
    const list=cards(route);
    assert.equal(list.length,route==='overview'?3:portalTopics.find(t=>route==='topic/'+t.id).guides.length);
    for(const card of list){
      assert.equal(card.label,guideSubject(card.id).label);
      if(seen.has(card.id))assert.deepEqual(card,seen.get(card.id));
      seen.set(card.id,card);
    }
  }
});
