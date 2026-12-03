/* Scene audio lives above the scrolling text; it never covers a passage. */
(() => {
  const data=window.WoyzeckSceneAudio;if(!data)return;
  const clock=seconds=>`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;
  let reader=null;
  const stopAll=root=>{
    const scope=root.matches('.guided-reading-text') ? root.closest('.guided-reading-reader')||root : root;
    scope.querySelectorAll('audio').forEach(audio=>audio.pause());
  };
  document.addEventListener('play',event=>{
    if(!event.target.matches('audio,video'))return;
    document.querySelectorAll('audio,video').forEach(media=>{if(media!==event.target)media.pause();});
  },true);
  function speeds(){
    const select=document.createElement('select');select.setAttribute('aria-label','Wiedergabetempo');
    for(const rate of [0.75,1,1.25,1.5]){const option=document.createElement('option');option.value=rate;option.textContent=`${String(rate).replace('.',',')}×`;option.selected=rate===1;select.append(option);}
    return select;
  }
  function downloadLink(entry,number){const link=document.createElement('a');link.href=entry.file;link.download=`woyzeck-szene-${String(number).padStart(2,'0')}.mp4`;link.textContent='MP4 herunterladen';return link;}
  function ensureReader(text){
    if(reader)return reader;
    const root=document.createElement('div');root.className='guided-reading-reader';text.before(root);
    const dock=document.createElement('div');dock.className='reading-audio-dock';dock.setAttribute('aria-label','Hörbuchsteuerung');
    const main=document.createElement('div');main.className='reading-audio-main';
    const label=document.createElement('label');label.className='reading-audio-scene-label';label.append('Hören: ');
    const picker=document.createElement('select');picker.setAttribute('aria-label','Szene zum Anhören');label.append(picker);
    const audio=document.createElement('audio');audio.controls=true;audio.preload='none';audio.setAttribute('aria-label','Hörbuch zur ausgewählten Szene');main.append(label,audio);
    const options=document.createElement('details');options.className='reading-audio-options';const summary=document.createElement('summary');summary.textContent='Tempo, Mitlesen und Download';
    const tools=document.createElement('div');tools.className='scene-audio-tools';const speedLabel=document.createElement('label');speedLabel.append('Tempo ');const speed=speeds();speedLabel.append(speed);
    const followLabel=document.createElement('label');followLabel.className='audio-follow-label';const follow=document.createElement('input');follow.type='checkbox';follow.checked=true;followLabel.append(follow,' Text mitführen');
    const download=document.createElement('a');download.textContent='MP4 herunterladen';tools.append(speedLabel,followLabel,download);
    const note=document.createElement('p');note.className='scene-audio-note';note.textContent='▶ neben einem Absatz startet an dieser Stelle. Die Hörfassung folgt einer Reclam-Ausgabe; einzelne Formulierungen weichen von der PDF ab.';options.append(summary,tools,note);
    const status=document.createElement('p');status.className='scene-audio-status';status.setAttribute('role','status');dock.append(main,options,status);root.append(dock,text);
    const records=new Map();let current=null,active=null,pending=null;
    function showParagraph(paragraph,behavior='smooth'){
      const box=paragraph.getBoundingClientRect(),area=text.getBoundingClientRect();
      const top=area.top+16,bottom=area.bottom-16;
      if(box.top<top || box.bottom>bottom)text.scrollBy({top:box.top-top,behavior});
    }
    function update(force=false){
      const record=records.get(current);if(!record)return;
      const cue=record.entry.cues.find(cue=>audio.currentTime>=cue.start && audio.currentTime<cue.end);
      const next=cue?record.paragraphs[cue.p]:null;
      if(next!==active){active?.classList.remove('audio-reading-current');active=next;active?.classList.add('audio-reading-current');}
      else if(!force)return;
      if(active && follow.checked && !audio.paused)showParagraph(active);
    }
    function activate(number){
      if(current===number)return;
      const record=records.get(number);if(!record)return;
      audio.pause();active?.classList.remove('audio-reading-current');active=null;pending=null;current=number;picker.value=String(number);
      audio.src=record.entry.file;audio.setAttribute('aria-label',`Hörbuch: PDF-Szene ${number} · ${record.entry.title}`);
      audio.playbackRate=Number(speed.value);download.href=record.entry.file;download.download=`woyzeck-szene-${String(number).padStart(2,'0')}.mp4`;status.textContent='';
    }
    function playAt(time){pending=time;audio.currentTime=time;audio.play().catch(()=>{status.textContent='Zum Starten bitte die Wiedergabetaste drücken.';});}
    picker.addEventListener('change',()=>{const playing=!audio.paused,number=Number(picker.value);activate(number);showParagraph(records.get(number).scene.querySelector('h3'),'instant');if(playing)playAt(0);});
    speed.addEventListener('change',()=>audio.playbackRate=Number(speed.value));follow.addEventListener('change',()=>update(true));
    audio.addEventListener('loadedmetadata',()=>{audio.playbackRate=Number(speed.value);if(pending!==null){audio.currentTime=pending;pending=null;}});
    audio.addEventListener('timeupdate',()=>update());audio.addEventListener('seeked',()=>update(true));audio.addEventListener('play',()=>{status.textContent='';update(true);});
    audio.addEventListener('ended',()=>{active?.classList.remove('audio-reading-current');active=null;});
    audio.addEventListener('error',()=>{if(current!==null)status.textContent='Die Aufnahme konnte nicht geladen werden. Versuche den MP4-Download.';});
    reader={root,audio,
      reset(){audio.pause();active?.classList.remove('audio-reading-current');active=null;current=null;pending=null;records.clear();picker.replaceChildren();audio.removeAttribute('src');audio.load();status.textContent='';options.open=false;},
      preserve(move){const playing=!audio.paused,time=audio.currentTime;move();if(current!==null){pending=time;audio.currentTime=time;if(playing)playAt(time);}},
      register(scene,number){
        const entry=data.scenes[number],paragraphs=[...scene.querySelectorAll('.guided-source-line')];records.set(number,{entry,paragraphs,scene});
        const option=document.createElement('option');option.value=number;option.textContent=`${number} · ${entry.title}`;picker.append(option);
        const launch=document.createElement('div');launch.className='scene-audio-launch';
        const start=document.createElement('button');start.type='button';start.textContent=`▶ Szene ${number} hören`;start.addEventListener('click',()=>{activate(number);playAt(0);});launch.append(start,downloadLink(entry,number));scene.querySelector('h3')?.after(launch);
        for(const cue of entry.cues){
          const paragraph=paragraphs[cue.p];if(!paragraph)continue;
          const button=document.createElement('button');button.type='button';button.className='audio-seek';button.textContent='▶';button.title=`Absatz ab ${clock(cue.start)} hören`;button.setAttribute('aria-label',`Diesen Absatz ab ${clock(cue.start)} hören`);
          button.addEventListener('click',()=>{activate(number);playAt(cue.start);});button.addEventListener('focus',()=>showParagraph(paragraph,'instant'));
          paragraph.classList.add('has-audio-cue');paragraph.prepend(button);
        }
        if(current===null)activate(number);
      }
    };return reader;
  }
  function attach(scene,number){if(data.scenes[number])ensureReader(document.querySelector('#guidedReadingText')).register(scene,number);}
  function forCard(card){
    const number=Number(Object.keys(data.scenes).find(key=>data.scenes[key].card===Number(card))),entry=data.scenes[number];
    const section=document.createElement('section');section.className='scene-audio-card';if(!entry)return section;
    const heading=document.createElement('h3');heading.textContent=`Hörfassung · PDF-Szene ${number}`;
    const player=document.createElement('div');player.className='scene-audio-player';const audio=document.createElement('audio');audio.controls=true;audio.preload='none';audio.src=entry.file;audio.setAttribute('aria-label',`Hörbuch: PDF-Szene ${number} · ${entry.title}`);
    const tools=document.createElement('div');tools.className='scene-audio-tools';const label=document.createElement('label');label.append('Tempo ');const speed=speeds();label.append(speed);speed.addEventListener('change',()=>audio.playbackRate=Number(speed.value));tools.append(label,downloadLink(entry,number));
    const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Zur Hörfassung';const note=document.createElement('p');note.className='scene-audio-note';note.textContent='Die Aufnahme liest eine kombinierte Lesefassung. Wortlaut und Figurennamen können von der hier gezeigten Handschrift abweichen. Die mitlaufende Textmarkierung findest du in «Begleitete Lektüre».';details.append(summary,note);player.append(audio,tools,details);section.append(heading,player);return section;
  }
  window.WoyzeckAudio={attach,forCard,stopAll,resetReader:()=>reader?.reset(),preservePlayback:move=>reader?reader.preserve(move):move()};
})();
