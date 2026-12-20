import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { transportStates, transportMatches, mapSvg } from '../transport-map.js';
const features=JSON.parse(readFileSync(new URL('../data/germany-states.geojson',import.meta.url))).features;
test('all state labels and outlines have a local destination',()=>{
 const svg=mapSvg(features);
 assert.equal(transportStates.length,16);
 for(const f of features){
  const code=f.properties.id.slice(3);
  assert.ok(svg.includes('<path data-region="'+code+'"'));
  assert.ok(svg.includes('<g data-region="'+code+'"'));
  const [state]=transportMatches(code,'');
  assert.ok(state.apps.length);
  for(const a of state.apps)assert.equal(new URL(a.url).protocol,'https:');
  assert.equal(new Set(state.apps.map(a=>a.url)).size,state.apps.length);
 }
});
test('city search overrides a previous state and resolves local networks',()=>{
 for(const [city,app] of Object.entries({'Nürnberg':'VGN',Nuremberg:'VGN',Nuernberg:'VGN',Bamberg:'VGN',Bayreuth:'VGN',Mannheim:'myVRN',Stuttgart:'VVS',Muenchen:'MVV',Ludwigshafen:'myVRN',Trier:'VRT',Kassel:'NVV',Dortmund:'VRR',Bonn:'VRS',Rostock:'VVW'})){
  assert.ok(transportMatches('BE',city)[0].apps[0].app.startsWith(app),city);
 }
 assert.equal(transportMatches('BW','')[0].apps[0].app,'bwegt');
 assert.equal(transportMatches('','myvrn').length,2);
 assert.deepEqual(transportMatches('','Unlisted town'),[]);
});
