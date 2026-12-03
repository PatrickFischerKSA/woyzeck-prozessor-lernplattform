import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';
const context=vm.createContext({window:{}});
for(const file of ['guided-reading-texts.js','scene-audio-data.js'])vm.runInContext(await readFile(new URL(`../public/woyzeck/${file}`,import.meta.url),'utf8'),context);
const audio=context.window.WoyzeckSceneAudio.scenes,pdf=context.window.WoyzeckGuidedScenes;
test('all 27 PDF scenes have separate playable MP4 files and a unique correctly mapped montage card',async()=>{
  assert.deepEqual(Object.keys(audio).map(Number),Array.from({length:27},(_,i)=>i+1));
  assert.deepEqual(Object.values(audio).map(s=>s.card).sort((a,b)=>a-b),Array.from({length:27},(_,i)=>i+1));
  for(const [number,scene] of Object.entries(audio)){
    assert.equal(scene.file,`assets/audio/woyzeck-szene-${number.padStart(2,'0')}.mp4`);
    const file=await readFile(new URL(`../public/woyzeck/${scene.file}`,import.meta.url));
    assert.equal(file.toString('ascii',4,8),'ftyp');
    assert.ok(file.length>100000 && file.length<15000000);
    const boxes=[];let offset=0;
    while(offset+8<=file.length){let length=file.readUInt32BE(offset);const name=file.toString('ascii',offset+4,offset+8);if(length===1)length=Number(file.readBigUInt64BE(offset+8));if(!length)break;boxes.push(name);offset+=length;}
    assert.ok(boxes.includes('moov') && boxes.includes('mdat'));
    assert.ok(boxes.indexOf('moov')<boxes.indexOf('mdat'),'Media metadata must precede the payload for streaming');
  }
  assert.equal(audio[10].card,18);assert.equal(audio[23].card,25);
});
test('paragraph cues stay within their own scene and point to actual paragraphs of the supplied PDF',()=>{
  let previousEnd=null;
  for(const [number,scene] of Object.entries(audio)){
    const paragraphs=pdf[number].flatMap(segment=>[...segment.html.matchAll(/<p class="guided-source-line[^\"]*">/g)]);
    assert.ok(scene.sourceEnd>scene.sourceStart);
    assert.ok(Math.abs(scene.duration-(scene.sourceEnd-scene.sourceStart))<0.002);
    if(previousEnd!==null)assert.equal(scene.sourceStart,previousEnd);
    previousEnd=scene.sourceEnd;
    assert.ok(scene.cues.length>=2);
    let lastP=-1,lastStart=-1;
    for(const cue of scene.cues){
      assert.ok(Number.isInteger(cue.p) && cue.p>=0 && cue.p<paragraphs.length);
      assert.ok(cue.p>lastP && cue.start>=lastStart);
      assert.ok(cue.start>=0 && cue.end>cue.start && cue.end<=scene.duration+0.001);
      assert.ok(cue.coverage>=0.32 && cue.coverage<=1);
      lastP=cue.p;lastStart=cue.start;
    }
  }
  assert.ok(audio[1].sourceStart>40,'Opening channel notice is excluded');
  assert.ok(audio[27].sourceEnd<3206,'Channel sign-off is excluded');
});
