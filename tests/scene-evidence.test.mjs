import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';
const code=await readFile(new URL('../public/woyzeck/scene-evidence.js',import.meta.url),'utf8');
function fixture(stored='[]') {
  const source={source:'https://www.marburger-buechner-ausgabe.de/textview?ccl1=57&p1=22',segments:[{page:22,html:'Andres. Ich fürcht mich.'},{page:23,html:'Woyzeck. Still!'}]};
  const data={cards:{1:{variants:[{refs:['H4,1']},{refs:['H1,1']}]}},sources:{'H4,1':source,'H1,1':{...source,segments:[{page:3,html:'Louis spricht.'}]}}};
  const context=vm.createContext({window:{WoyzeckSceneTexts:data},document:{createElement:()=>({set innerHTML(value){this.textContent=value;}})},localStorage:{getItem:()=>stored},sceneById:()=>({title:'Freies Feld'})});
  vm.runInContext(code,context);return context;
}
const entry={card:1,variant:0,quote:'Ich fürcht mich.',parts:[{ref:'H4,1',page:22,start:8,end:24}]};
// Exact offsets are calculated from the source, not from a card paraphrase.

test('highlight anchors and exact source quotation survive JSON backup and local reload',()=>{
  const c=fixture(JSON.stringify([entry]));
  assert.equal(vm.runInContext('sceneEvidence.length',c),1);
  const cleaned=c.cleanSceneEvidence(JSON.parse(JSON.stringify([entry,entry])));
  assert.equal(cleaned.length,1);assert.equal(cleaned[0].quote,entry.quote);
  assert.match(c.sceneEvidenceCitation(cleaned[0]),/H4,1; MBA 7.2, S. 22/);
  assert.match(c.sceneEvidenceCitation(cleaned[0]),/Quelle: https:/);
});
test('invalid offsets, mismatched quotation, work state and source page are rejected',()=>{
  const c=fixture();
  for(const bad of [{...entry,quote:'Erfundener Text'},{...entry,variant:1},{...entry,parts:[{...entry.parts[0],end:999}]},{...entry,parts:[{...entry.parts[0],page:3}]},null]) assert.equal(c.cleanSceneEvidence([bad]).length,0);
  assert.equal(c.cleanSceneEvidence(undefined).length,0);
});
test('quotations spanning printed pages retain both anchors and page references',()=>{
  const c=fixture();const multi={...entry,quote:'mich.\nWoyzeck.',parts:[{ref:'H4,1',page:22,start:19,end:24},{ref:'H4,1',page:23,start:0,end:8}]};
  const cleaned=c.cleanSceneEvidence([multi]);assert.equal(cleaned.length,1);assert.match(c.sceneEvidenceCitation(cleaned[0]),/S. 22, 23/);
});
