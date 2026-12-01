import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';
const script = await readFile(new URL('../public/woyzeck/scene-texts.js',import.meta.url),'utf8');
const context = vm.createContext({window:{}});vm.runInContext(script,context);
const {cards,sources} = context.window.WoyzeckSceneTexts;
const textOf = ref => sources[ref].segments.map(segment=>segment.html).join('\n');
test('all 27 scene cards have complete, identified source scenes with working local data',()=>{
  assert.deepEqual(Object.keys(cards).map(Number),Array.from({length:27},(_,i)=>i+1));
  for(const [id,card] of Object.entries(cards)){
    assert.ok(card.variants.length>0,`Card ${id}`);
    for(const variant of card.variants)for(const ref of variant.refs){
      assert.match(ref,/^H[1-4],\d+$/);
      const source=sources[ref];assert.ok(source,ref);
      assert.match(source.source,/^https:\/\/www\.marburger-buechner-ausgabe\.de\/textview\?ccl1=57&p1=\d+$/);
      assert.ok(source.segments.length>0);
      for(const segment of source.segments){
        assert.ok(Number.isInteger(segment.page));assert.ok(segment.html.trim().length>20,ref);
        assert.doesNotMatch(segment.html,/<(?:script|iframe|img)\b|on\w+=/i);
      }
    }
  }
});
test('source text spanning printed pages retains the opening and ending of the Doctor scene',()=>{
  assert.deepEqual([...sources['H4,8'].segments.map(s=>s.page)],[26,27]);
  const text=textOf('H4,8');
  for(const fragment of ['Was erleb','Harnstoff','Erbsen','seinen Puls'])assert.ok(text.includes(fragment),fragment);
  assert.doesNotMatch(text,/lineNum|msPage|B7\.2seg_/);
});
test('early names and editorial signs are preserved rather than rewritten to fit the cards',()=>{
  const text=textOf('H1,15');assert.ok(text.includes('Louis'));assert.ok(text.includes('Margreth'));
  assert.ok(text.includes('〈'));assert.match(cards['20'].note,/Louis und Margreth/);
});
test('different work states stay separately selectable and the incomplete H4 scene is not silently completed',()=>{
  assert.equal(cards['3'].variants.length,2);assert.equal(cards['9'].variants.length,2);
  assert.deepEqual([...cards['9'].variants[0].refs],['H2,7']);
  assert.deepEqual([...cards['9'].variants[1].refs],['H4,9']);
  assert.match(textOf('H4,9'),/Arbeitslücke/);
  assert.ok(textOf('H2,7').length>textOf('H4,9').length);
});
