"""Extract the supplied PDF's scene text, preserving printed-page references.
Usage: python build-guided-reading.py /path/to/Woyzeck_Lesefassung.pdf
Requires pdfplumber. No dialogue or editorial readings are rewritten.
"""
import sys,re,json,html
from pathlib import Path
import pdfplumber
scenes={};current=None
with pdfplumber.open(sys.argv[1]) as pdf:
 for number,page in enumerate(pdf.pages,1):
  for line in page.crop((65,50,550,795)).extract_text_lines(return_chars=True):
   text=line['text'];match=re.fullmatch(r'\[Lesefassung Szene (\d+)\]',text)
   if match:current=int(match[1]);continue
   if current is None:continue
   segments=scenes.setdefault(str(current),[])
   if not segments or segments[-1]['page']!=number:segments.append({'page':number,'html':''})
   value=html.escape(text);prefix=''
   chars=[c for c in line['chars'] if c['text'].strip()]
   if chars and all('Italic' in c['fontname'] for c in chars):value='<em>'+value+'</em>'
   else:
    for char in line['chars']:
     if 'Bold' not in char['fontname']:break
     prefix+=char['text']
    if prefix and text.startswith(prefix.strip()):
     prefix=prefix.strip();rest=text[len(prefix):]
     if rest and not rest[0].isspace() and rest[0] not in ',.;:!?':rest=' '+rest
     value='<strong>'+html.escape(prefix)+'</strong>'+html.escape(rest)
   kind='editorial' if re.match(r'^\[(ergänzt|Ein bis|Etwa)',text,re.I) else 'italic' if chars and all('Italic' in c['fontname'] for c in chars) else ('verse' if min(c['x0'] for c in chars)>88 else 'normal')
   segment=segments[-1]
   if segment.get('_kind')==kind and kind!='verse' and not prefix and not text.startswith('['):
    segment['html']=segment['html'][:-4]+' '+value+'</p>'
   else:segment['html']+='<p class="guided-source-line'+(' guided-source-verse' if kind=='verse' else '')+'">'+value+'</p>'
   segment['_kind']=kind
for segments in scenes.values():
 for segment in segments:segment.pop('_kind',None)
assert sorted(map(int,scenes))==list(range(1,28))
Path('public/woyzeck/guided-reading-texts.js').write_text('/* Scene text extracted from the supplied PDF; page numbers refer to that PDF. */\nwindow.WoyzeckGuidedScenes='+json.dumps(scenes,ensure_ascii=False,separators=(',',':'))+';\n')
print('Extracted all 27 PDF scenes across 18 printed pages.')
