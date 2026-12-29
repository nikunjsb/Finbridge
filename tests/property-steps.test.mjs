import {test} from 'node:test';
import assert from 'node:assert/strict';
import {propertyPage} from '../property-planner.js';
test('Property checklist lives beside the calculator with independent, sourced steps',()=>{
 const html=propertyPage();
 const rows=[...html.matchAll(/<details data-buy="([^"]+)">([\s\S]*?)<\/details>/g)];
 assert.deepEqual(rows.map(m=>m[1]),['budget','view','income','loan','sign','pay','keys','title']);
 for(const [,key,body] of rows){
   assert.match(body,/href="https:\/\//,key);
   assert.match(body,/type="checkbox"/,key);
 }
 assert.equal(html.split('id="propertyForm"').length,2);
 assert.ok(html.indexOf('id="buySteps"')<html.indexOf('id="propertyForm"'));
});
