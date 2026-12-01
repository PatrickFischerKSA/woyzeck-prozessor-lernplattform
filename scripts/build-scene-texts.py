"""Build the local reader from the Marburger Ausgabe's public TEI page JSON.
Run with the previously fetched /tmp/mba-scenes-raw.json; source references are
retained per scene and printed page. No variants are silently merged.
"""
import json,re,html
from pathlib import Path
raw_path=Path('/tmp/mba-scenes-raw.json')
if not raw_path.exists():
 import urllib.request,concurrent.futures
 base='https://www.marburger-buechner-ausgabe.de/api/api'
 def get(path):return json.load(urllib.request.urlopen(base+path,timeout=30))
 pages=get('/werk/volumeinfo/57')['PageList']
 raw={}
 def collect(node,page):
  if isinstance(node,dict):
   siglum=node.get('attributes',{}).get('n','')
   if node.get('name')=='div' and re.fullmatch(r'H[1-4],\d+',siglum):
    raw.setdefault(siglum,[]).append({'page':page,'node':node});return
   for child in node.values():collect(child,page)
  elif isinstance(node,list):
   for child in node:collect(child,page)
 def load(page):return page,get('/werk/jsonpage/mba_emd72/'+str(page['Index']))
 with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
  for page,node in pool.map(load,pages):collect(node,page['Page'])
else:raw=json.loads(raw_path.read_text())
def render(node,in_speech=False):
 if node.get('type')=='text':return html.escape(re.sub(r'\s+',' ',node.get('text','')))
 name=node.get('name','');a=node.get('attributes',{})
 if name in ['note','label','pb']:return ''
 if name=='supplied' and a.get('reason')=='paging':return ''
 if name=='lb' or name=='space':return ' '
 content=''.join(render(n,in_speech or name=='sp') for n in node.get('elements',[]))
 if not content.strip():return ''
 if name=='sp':return '<div class="reader-speech">'+content+'</div>'
 if name=='speaker':return '<strong class="reader-speaker">'+content+'</strong> '
 if name=='p':return ('<span class="reader-prose">'+content+'</span>') if in_speech else '<p>'+content+'</p>'
 if name=='stage':return ('<em class="reader-stage">'+content+'</em> ') if in_speech else '<p class="reader-stage">'+content+'</p>'
 if name=='ab':return '<div class="reader-block">'+content+'</div>'
 if name=='lg':return '<div class="reader-verse">'+content+'</div>'
 if name=='l':return '<span class="reader-verse-line">'+content+'</span>'
 if name=='unclear':return '<span class="reader-unclear" title="Unsichere Lesung in der Edition">'+content+'</span>'
 if name=='supplied' and a.get('resp')=='editor':return '<span class="reader-editorial">'+content+'</span>'
 return content
sources={}
for siglum,fragments in raw.items():
 segments=[]
 for f in fragments:
  text=render(f['node']).strip()
  if text:segments.append({'page':f['page'],'html':text})
 if segments:sources[siglum]={'siglum':siglum,'segments':segments,'source':'https://www.marburger-buechner-ausgabe.de/textview?ccl1=57&p1='+str(segments[0]['page'])}
map_={i:[f'H4,{i}'] for i in range(1,18)}
map_.update({3:['H2,3','H2,4','H2,5'],18:['H3,1'],19:['H1,14'],20:['H1,15'],21:['H1,16'],22:['H1,17'],23:['H1,19'],24:['H1,20'],25:['H1,18'],26:['H1,21'],27:['H3,2']})
cards={}
for i,refs in map_.items():
 note=''
 if any(r.startswith('H1,') for r in refs):note='Früher Entwurf H1: Die Hauptfiguren heissen hier Louis und Margreth. Die Kartenzusammenfassung verwendet die späteren Namen Woyzeck und Marie. Im Quellentext bleiben die ursprünglichen Namen stehen.'
 if i==18:note='Professorenszene aus H3,1. Die Anrede wechselt zwischen Professor und Doktor; diese Unklarheit wird im Abschnitt über die Editionskontroverse erläutert.'
 variants=[{'label':' · '.join(refs),'refs':refs}]
 if i==9:
  note='H4,9 endet mit einer Arbeitslücke vor Woyzecks Auftritt. Die frühere Szene H2,7 enthält die ausführlichere Begegnung mit Hauptmann und Doktor. Beide Arbeitsstände sind hier getrennt lesbar.'
  variants=[{'label':'Ausführlichere Szene · H2,7','refs':['H2,7']},{'label':'Späterer Arbeitsstand · H4,9','refs':['H4,9']}]
 if i==3:
  note='Diese Karte bündelt Jahrmarktsmaterial. H4,3 enthält nur eine Überschrift mit einer Arbeitslücke. Deshalb kannst du hier die Szenen H2,3–5 oder die Budenszenen H1,1–2 lesen. Die Arbeitsstände werden getrennt gezeigt.'
  variants=[{'label':'Jahrmarkt · H2,3–5','refs':['H2,3','H2,4','H2,5']},{'label':'Buden · H1,1–2','refs':['H1,1','H1,2']}]
 cards[str(i)]={'variants':variants,'note':note}
used={r for c in cards.values() for v in c['variants'] for r in v['refs']}
data={'edition':'Georg Büchner: Woyzeck. Marburger Ausgabe, Band 7.2, Emendierter Text, erläutert.','cards':cards,'sources':{r:sources[r] for r in sorted(used)}}
Path('public/woyzeck/scene-texts.js').write_text('/* Gemeinfreie Dramentexte nach MBA 7.2. Lesedarstellung ohne Druckzeilen und Kommentarapparat. */\nwindow.WoyzeckSceneTexts = '+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(cards),'cards',len(used),'source scenes')
for sig in sorted(used):
 src=sources[sig];text=' '.join(re.sub('<[^>]+>',' ',x['html']) for x in src['segments']);print(sig,[x['page'] for x in src['segments']],len(text),text[:80],text[-80:])
