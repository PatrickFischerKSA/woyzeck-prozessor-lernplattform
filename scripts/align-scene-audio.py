"""Align a local whisper.cpp JSON transcript with paragraphs of the PDF reader.
Usage: python scripts/align-scene-audio.py /path/to/whisper-full.json
Creates paragraph timing cues; never changes the displayed source text.
"""
import json,re,sys,bisect,unicodedata,difflib
from pathlib import Path
from html.parser import HTMLParser
root=Path(__file__).resolve().parent.parent
class Paragraphs(HTMLParser):
 def __init__(self):super().__init__();self.paragraphs=[];self.current=None
 def handle_starttag(self,tag,attrs):
  if tag=='p':self.current=''
 def handle_data(self,value):
  if self.current is not None:self.current+=value
 def handle_endtag(self,tag):
  if tag=='p' and self.current is not None:self.paragraphs.append(self.current);self.current=None
source=(root/'public/woyzeck/guided-reading-texts.js').read_text()
pdf=json.loads(source.split('window.WoyzeckGuidedScenes=',1)[1].strip().removesuffix(';'))
transcript=json.loads(Path(sys.argv[1]).read_text())['transcription']
text='';positions=[];tokens=[]
for segment in transcript:
 for token in segment['tokens']:
  if token['text'].startswith('[_') or token['offsets']['from']<0:continue
  positions.append(len(text));text+=token['text'];tokens.append(token)
def norm(word):
 word=''.join(c for c in unicodedata.normalize('NFD',word.casefold()) if unicodedata.category(c)!='Mn').replace('ß','ss')
 return {'woizek':'woyzeck','woizeck':'woyzeck','wojcek':'woyzeck','wojzeck':'woyzeck','woizegg':'woyzeck','woizeg':'woyzeck','wojzek':'woyzeck','doctor':'doktor','nit':'nicht','thut':'tut','todt':'tot','seyn':'sein','sey':'sei','seyd':'seid','thun':'tun','wirthshaus':'wirtshaus','wirthin':'wirtin','wirth':'wirt'}.get(word,word)
def words(text):return [norm(m[0]) for m in re.finditer(r'[\w]+',text.replace('[','').replace(']',''),re.UNICODE)]
spoken=[]
for match in re.finditer(r'\w+',text,re.UNICODE):
 first=bisect.bisect_right(positions,match.start())-1;last=bisect.bisect_right(positions,match.end()-1)-1
 value={'word':norm(match[0]),'start':tokens[first]['offsets']['from']/1000,'end':max(t['offsets']['to'] for t in tokens[first:last+1])/1000}
 if value['word']=='jawohl':spoken.extend([{**value,'word':'ja'},{**value,'word':'wohl'}])
 else:spoken.append(value)
card_numbers=[1,2,3,4,5,6,7,8,9,18,10,11,12,13,14,15,16,17,19,20,21,22,25,23,24,26,27]
titles=['Freies Feld','Marie am Fenster','Buden. Lichter. Volk','Marie und die Ohrringe','Beim Hauptmann','Marie und der Tambourmajor','Marie und Woyzeck','Beim Doktor','Hauptmann und Doktor auf der Strasse','Der Hof des Professors','Die Wachtstube','Das Wirtshaus: der Tanz','Freies Feld: die Stimmen','Nacht','Das Wirtshaus: der Kampf','Der Messerkauf','Maries Bibellektüre','Kaserne','Vor der Haustür: das Märchen','Marie und Woyzeck vor der Stadt','Es kommen Leute','Das Wirtshaus: Blutspuren','Die Kinder','Woyzeck kehrt zurück','Woyzeck am Teich','Gerichtsdiener. Barbier. Arzt. Richter','Der Idiot. Das Kind. Woyzeck']
result={'numbering':'PDF-Lesefassung','source':'Bereitgestelltes Hörbuch; die Ansage nennt eine Reclam-Ausgabe.','scenes':{}};report=[]
for cut in json.loads((root/'scripts/woyzeck-audio-cuts.json').read_text())['scenes']:
 number=cut['pdfScene'];start=cut['start'];end=cut['end'];paragraphs=[]
 for segment in pdf[str(number)]:
  parser=Paragraphs();parser.feed(segment['html']);paragraphs.extend(parser.paragraphs)
 expected=[];owners=[];lengths=[]
 for index,paragraph in enumerate(paragraphs):
  part=words(paragraph);expected.extend(part);owners.extend([index]*len(part));lengths.append(len(part))
 actual=[word for word in spoken if start<=word['start']<end]
 matcher=difflib.SequenceMatcher(None,expected,[word['word'] for word in actual],autojunk=False)
 matches={}
 for block in matcher.get_matching_blocks():
  for offset in range(block.size):matches.setdefault(owners[block.a+offset],[]).append(actual[block.b+offset])
 cues=[]
 for index,matched in sorted(matches.items()):
  coverage=len(matched)/max(1,lengths[index])
  if re.match(r'^\[(ergänzt|Ein bis|Etwa)',paragraphs[index],re.I):continue
  if coverage<0.32 or len(matched)<(1 if lengths[index]<=5 else 2):continue
  cueStart=max(0,min(word['start'] for word in matched)-start-0.1);cueEnd=min(end-start,max(word['end'] for word in matched)-start+0.3)
  if cueEnd>cueStart:cues.append({'p':index,'start':round(cueStart,3),'end':round(cueEnd,3),'coverage':round(coverage,3)})
 for i,cue in enumerate(cues[:-1]):cue['end']=max(cue['start']+0.01,min(cue['end'],cues[i+1]['start']))
 duration=round(end-start,3);coverage=sum(len(v) for v in matches.values())/len(expected)
 result['scenes'][str(number)]={'title':titles[number-1],'card':card_numbers[number-1],'file':f'assets/audio/woyzeck-szene-{number:02d}.mp4','sourceStart':start,'sourceEnd':end,'duration':duration,'cues':cues}
 report.append({'scene':number,'duration':duration,'matchedWords':round(coverage,3),'paragraphs':len(paragraphs),'synchronisedParagraphs':len(cues),'unmatchedParagraphs':[{'p':i,'text':p[:140]} for i,p in enumerate(paragraphs) if i not in [c['p'] for c in cues]]})
 print(f'Szene {number:02d}: {coverage:.1%} Wortabgleich, {len(cues)}/{len(paragraphs)} Absätze',flush=True)
(root/'public/woyzeck/scene-audio-data.js').write_text('/* Reviewed scene cuts and paragraph cues for the supplied audiobook. */\nwindow.WoyzeckSceneAudio='+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';\n')
Path('/private/tmp/woyzeck-audio-sync/alignment-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
