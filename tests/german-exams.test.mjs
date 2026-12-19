import test from 'node:test';
import assert from 'node:assert/strict';
import {examGuide,professionalExams} from '../german-exams.js';
import {courseCities} from '../german-courses.js';

test('German classes and citizenship exam finder',()=>{
  assert.ok(courseCities.includes('Kiel'));
  assert.ok(courseCities.filter(city=>!city.includes('India')).length>=37);
  assert.equal(new Set([...examGuide.matchAll(/<option value="([A-Z]{2})"/g)].map(x=>x[1])).size,16);
  for(const name of ['17/33','telc','Goethe','TestDaF','Einbürgerungstest','oet.bamf.de'])assert.ok(examGuide.includes(name),name);
});
test('recognition exam guidance distinguishes role, state and qualification',()=>{
  const doctor=professionalExams(true,'third','Baden-Württemberg');
  for(const term of ['Fachsprachprüfung','Kenntnisprüfung','Stuttgart'])assert.ok(doctor.includes(term));
  const nurse=professionalExams(false,'third','Bayern');
  assert.match(nurse,/Anpassungslehrgang/);
  assert.match(nurse,/Bavaria/);
  assert.doesNotMatch(nurse,/medical Fachsprachprüfung/);
  const eu=professionalExams(false,'eu','Berlin');
  assert.match(eu,/Eignungsprüfung/);
  assert.doesNotMatch(eu,/Kenntnisprüfung/);
  assert.doesNotMatch(professionalExams(true,'germany','Berlin'),/Kenntnisprüfung/);
});
