"""Cut the user-provided audiobook into reviewed PDF-scene MP4 files.
Usage: python scripts/cut-scene-audio.py /path/to/audiobook.mp4
Requires ffmpeg. Keeps the source cover/video (ten frames/sec) and original voice.
"""
import json,sys,subprocess,concurrent.futures
from pathlib import Path
root=Path(__file__).resolve().parent.parent
cuts=json.loads((root/'scripts/woyzeck-audio-cuts.json').read_text())['scenes']
target=root/'public/woyzeck/assets/audio';target.mkdir(parents=True,exist_ok=True)
def cut(scene):
 number=scene['pdfScene'];path=target/f'woyzeck-szene-{number:02d}.mp4'
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-ss',str(scene['start']),'-i',sys.argv[1],'-t',str(round(scene['end']-scene['start'],3)),'-map','0:v:0','-map','0:a:0','-vf','fps=10,scale=960:-2','-c:v','libx264','-preset','fast','-crf','28','-threads','2','-c:a','aac','-b:a','96k','-ac','1','-movflags','+faststart','-metadata',f'title=Woyzeck · PDF-Szene {number}',str(path)],check=True)
 print(f'Szene {number:02d}: {path.stat().st_size} bytes',flush=True)
selected={int(number) for number in sys.argv[2:]}
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:list(pool.map(cut,[scene for scene in cuts if not selected or scene['pdfScene'] in selected]))
