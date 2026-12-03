import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';
const controller=await readFile(new URL('../public/woyzeck/guided-reading.js',import.meta.url),'utf8');
const texts=await readFile(new URL('../public/woyzeck/guided-reading-texts.js',import.meta.url),'utf8');
const workshop=await readFile(new URL('../public/woyzeck/workshop.js',import.meta.url),'utf8');
const c=vm.createContext({window:{}});
vm.runInContext(controller.slice(0,controller.indexOf('(() =>'))+'\n'+texts,c);
const stations=vm.runInContext('guidedReadingStations',c);
const scenes=c.window.WoyzeckGuidedScenes;
test('eight reading stations cover the supplied PDF scenes exactly once and point to their actual opening pages',()=>{
  assert.equal(stations.length,8);const covered=[];
  for(const station of stations){
    const bounds=station.scenes.match(/^(\d+)(?:–(\d+))?/);const from=Number(bounds[1]),to=Number(bounds[2]||bounds[1]);
    assert.equal(station.page,scenes[from][0].page);
    for(let n=from;n<=to;n++){assert.ok(scenes[n].every(segment=>segment.html.length>10));covered.push(n);}
    assert.equal(station.questions.length,2);assert.ok(station.counter.length>60);assert.ok(station.tip.length>60);
  }
  assert.deepEqual(covered,Array.from({length:27},(_,i)=>i+1));
  assert.match(scenes[10].map(s=>s.html).join(''),/Professor/);
  assert.match(scenes[23].map(s=>s.html).join(''),/Kind/);
  assert.match(scenes[27].map(s=>s.html).join(''),/Woyzeck/);
});
test('reading observations, interpretations, counter-readings and transfer question survive the existing backup cleaner',()=>{
  vm.runInContext(workshop.slice(0,workshop.indexOf('let journal =')),c);
  const value={guided01evidence:'PDF-Szene 1, S. 1: Textbeleg',guided01reading:'Meine Lesart',guided01counter:'Gegenprobe',guided08reading:'Schluss bleibt offen',guidedMontageQuestion:'Wie verändert …?',question:'Bisherige Frage',unknown:'discard'};
  const clean=c.cleanJournal(JSON.parse(JSON.stringify(value)));
  for(const [key,text] of Object.entries(value))if(key!=='unknown')assert.equal(clean[key],text);
  assert.equal(clean.unknown,undefined);
  assert.equal(vm.runInContext('journalKeys.filter(key=>key.startsWith("guided")).length',c),25);
  assert.match(vm.runInContext('journalLabels.guided08reading',c),/Lektüre 8/);
});
