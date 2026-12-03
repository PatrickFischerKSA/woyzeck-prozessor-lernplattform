/* One locally cut MP4 per PDF scene; cues refer to paragraphs of that PDF. */
(() => {
  const data=window.WoyzeckSceneAudio;
  if(!data)return;
  const clock=seconds=>`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;
  const stopAll=root=>root.querySelectorAll('audio').forEach(audio=>audio.pause());
  document.addEventListener('play',event=>{
    if(!event.target.matches('audio,video'))return;
    document.querySelectorAll('audio,video').forEach(media=>{if(media!==event.target)media.pause();});
  },true);
  function attach(scene,number,{sync=true}={}) {
    const entry=data.scenes[number];if(!entry)return;
    const paragraphs=[...scene.querySelectorAll('.guided-source-line')];
    const player=document.createElement('div');player.className='scene-audio-player';
    const title=document.createElement('p');title.className='scene-audio-title';title.textContent=`PDF-Szene ${number} hören · ${clock(entry.duration)}`;
    const audio=document.createElement('audio');audio.controls=true;audio.preload='none';audio.src=entry.file;audio.setAttribute('aria-label',`Hörbuch: PDF-Szene ${number} · ${entry.title}`);
    const tools=document.createElement('div');tools.className='scene-audio-tools';
    const speedLabel=document.createElement('label');speedLabel.append('Tempo ');const speed=document.createElement('select');
    for(const rate of [0.75,1,1.25,1.5]){const option=document.createElement('option');option.value=rate;option.textContent=`${String(rate).replace('.',',')}×`;option.selected=rate===1;speed.append(option);}
    speedLabel.append(speed);speed.addEventListener('change',()=>audio.playbackRate=Number(speed.value));
    const download=document.createElement('a');download.href=entry.file;download.download=`woyzeck-szene-${String(number).padStart(2,'0')}.mp4`;download.textContent='MP4 herunterladen';tools.append(speedLabel,download);
    const status=document.createElement('p');status.className='scene-audio-status';status.setAttribute('role','status');
    player.append(title,audio,tools,status);scene.querySelector('h3')?.after(player);
    if(!sync){const note=document.createElement('p');note.className='scene-audio-note';note.textContent='Die Aufnahme liest eine kombinierte Lesefassung. Wortlaut und Figurennamen können von der hier gezeigten Handschrift abweichen. Die mitlaufende Textmarkierung findest du in «Begleitete Lektüre».';player.append(note);return;}
    const followLabel=document.createElement('label');followLabel.className='audio-follow-label';const follow=document.createElement('input');follow.type='checkbox';follow.checked=true;followLabel.append(follow,' Text automatisch mitführen');tools.append(followLabel);
    let active=null,pending=null;
    function seek(time){pending=time;audio.currentTime=time;audio.play().catch(()=>{status.textContent='Zum Starten bitte die Wiedergabetaste drücken.';});}
    audio.addEventListener('loadedmetadata',()=>{if(pending!==null){audio.currentTime=pending;pending=null;}});
    for(const cue of entry.cues){
      const paragraph=paragraphs[cue.p];if(!paragraph)continue;
      const button=document.createElement('button');button.type='button';button.className='audio-seek';button.textContent='▶';button.title=`Absatz ab ${clock(cue.start)} hören`;button.setAttribute('aria-label',`Diesen Absatz ab ${clock(cue.start)} hören`);button.addEventListener('click',()=>seek(cue.start));button.addEventListener('focus',()=>{const container=scene.closest('.guided-reading-text');const delta=paragraph.getBoundingClientRect().top-(container.getBoundingClientRect().top+player.offsetHeight+10);if(delta<0)container.scrollBy({top:delta,behavior:'instant'});});paragraph.classList.add('has-audio-cue');paragraph.prepend(button);
    }
    function update(){
      const cue=entry.cues.find(cue=>audio.currentTime>=cue.start && audio.currentTime<cue.end);
      const next=cue?paragraphs[cue.p]:null;
      if(next===active)return;
      active?.classList.remove('audio-reading-current');active=next;active?.classList.add('audio-reading-current');
      if(active && follow.checked && !audio.paused){
        const container=scene.closest('.guided-reading-text');const box=active.getBoundingClientRect(),area=container.getBoundingClientRect();
        const top=area.top+player.offsetHeight+10;
        if(box.top<top || box.bottom>area.bottom-10)container.scrollBy({top:box.top-top,behavior:'smooth'});
      }
    }
    audio.addEventListener('timeupdate',update);audio.addEventListener('seeked',update);
    audio.addEventListener('play',()=>{status.textContent='Der vorgelesene Absatz wird markiert. ▶ startet an der Textstelle.';});
    audio.addEventListener('ended',()=>{active?.classList.remove('audio-reading-current');active=null;status.textContent='Szene beendet.';});
    audio.addEventListener('error',()=>{status.textContent='Die Aufnahme konnte nicht geladen werden. Versuche den MP4-Download.';});
    const note=document.createElement('p');note.className='scene-audio-note';note.textContent='Absatzweiser Abgleich. Hörfassung: Reclam; einzelne Formulierungen weichen von der PDF ab.';player.append(note);
  }
  function forCard(card){
    const number=Number(Object.keys(data.scenes).find(key=>data.scenes[key].card===Number(card)));
    const section=document.createElement('section');section.className='scene-audio-card';const heading=document.createElement('h3');heading.textContent='Hörfassung zur Szene';section.append(heading);attach(section,number,{sync:false});return section;
  }
  window.WoyzeckAudio={attach,forCard,stopAll};
})();
