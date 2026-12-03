import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
const c=vm.createContext({window:{}});
for(const file of ['guided-reading-texts.js','reading-solutions.js','reading-feedback-model.js'])vm.runInContext(await readFile(new URL(`../public/woyzeck/${file}`,import.meta.url),'utf8'),c);
const model=c.window.WoyzeckReadingFeedback,solutions=c.window.WoyzeckReadingSolutions;
const analyze=(id,field,entries)=>model.analyze({id},field,entries);
test('all eight suggestions cite quotations actually present in their stated PDF scene and page',()=>{
  assert.deepEqual(Object.keys(solutions),['01','02','03','04','05','06','07','08']);
  for(const solution of Object.values(solutions)){
    assert.equal(solution.interpretations.length,2);
    for(const quote of solution.quotes){const found=model.checkQuote(quote.quote);assert.ok(found.hits.some(hit=>hit.scene===quote.scene&&hit.pages.includes(quote.page)),JSON.stringify(quote));}
  }
});
test('source feedback distinguishes exact quotation, wrong attribution and invented wording',()=>{
  const good=analyze('01','evidence',{evidence:'In PDF-Szene 1, S. 1 sagt Andres: «Ich fürcht mich.»'});
  assert.ok(good.some(item=>item.kind==='check'&&item.text.includes('Wortlaut nachweisbar')));assert.ok(!good.some(item=>item.kind==='review'));
  const wrong=analyze('01','evidence',{evidence:'PDF-Szene 1, S. 1: «Er hat sein Kind nicht angesehn.»'});
  assert.ok(wrong.some(item=>item.kind==='review'&&item.text.includes('PDF-Szene 2, S. 2')));
  const fabricated=analyze('01','evidence',{evidence:'PDF-Szene 1, S. 1: «Woyzeck ist heute mit seinem Leben zufrieden.»'});
  assert.ok(fabricated.some(item=>item.kind==='review'&&item.text.includes('nicht im gleichen Wortlaut')));
});
test('quotation matching supports German quotation marks, editorial brackets and ordered omissions',()=>{
  assert.ok(model.checkQuote('Geld, Geld … Moral in die Welt').hits.some(hit=>hit.scene===5&&hit.pages.includes(5)));
  assert.ok(model.checkQuote('ich muß mich waschen').hits.some(hit=>hit.scene===25));
  assert.equal(model.quotations('Andres sagt: „Ich fürcht mich.“').length,1);
  assert.equal(model.quotations('Andres sagt: "Ich fürcht mich."').length,1);
  assert.equal(model.checkQuote('Moral in die Welt … Geld, Geld').hits.length,0,'Ellipsis must preserve source order');
});
test('a definite drowning claim prompts a source counter-check while an explicit negation does not',()=>{
  const claim=analyze('07','reading',{evidence:'PDF-Szene 25, S. 17: Waschen.',reading:'Woyzeck ertrinkt im Teich.'});
  assert.ok(claim.some(item=>item.kind==='review'&&item.text.includes('Szene 27')));
  const cautious=analyze('07','reading',{evidence:'PDF-Szene 25, S. 17: Waschen.',reading:'Woyzeck ertrinkt nicht; sein Tod wird nicht gezeigt.'});
  assert.ok(!cautious.some(item=>item.kind==='review'));
});
test('feedback gives next steps without changing a learner answer or grading alternative interpretations',()=>{
  const entries={evidence:'',reading:'Die Szene lässt sich als Distanz lesen.',counter:'Vielleicht entsteht zugleich eine andere Verbindung?'};
  const original=JSON.stringify(entries);const feedback=analyze('01','reading',entries);
  assert.ok(feedback.some(item=>item.text.includes('Beobachtung mit Textbeleg')));
  assert.ok(analyze('01','counter',entries).some(item=>item.kind==='reflection'));
  assert.ok(analyze('01','evidence',entries).some(item=>item.kind==='hint'));
  assert.equal(JSON.stringify(entries),original);
  for(const reading of ['Ich sehe Nähe, weil Marie nachfragt.','Ich sehe Distanz, weil Woyzeck sofort geht.']){
    const result=analyze('01','reading',{evidence:'PDF-Szene 2, S. 2',reading});
    assert.ok(!result.some(item=>item.kind==='review'));
    assert.ok(!result.some(item=>/inhaltlich richtig|inhaltlich falsch|punktzahl/i.test(item.text)));
  }
});
