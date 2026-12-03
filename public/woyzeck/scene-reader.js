/* Read the complete, explicitly identified source scenes behind each card. */
(() => {
  const data = window.WoyzeckSceneTexts;
  const dialog = document.querySelector('#sceneReaderDialog');
  if (!data || !dialog) return;
  const picker = document.querySelector('#sceneReaderPicker');
  const variant = document.querySelector('#sceneReaderVariant');
  const body = document.querySelector('#sceneReaderBody');
  const text = document.querySelector('#sceneReaderText');
  const note = document.querySelector('#sceneReaderNote');
  const add = document.querySelector('#addSceneFromReader');
  const previous = document.querySelector('#previousSceneText');
  const next = document.querySelector('#nextSceneText');
  let selectedEvidence = null;
  const selectionStatus = document.querySelector('#sceneSelectionStatus');
  const evidenceStatus = document.querySelector('#sceneEvidenceStatus');
  const markSelection = document.querySelector('#markSceneSelection');
  const useSelection = document.querySelector('#useSceneSelection');
  let current = 1, order = [], opener, readingContext = 'material', orderLabel = 'Materialauswahl';
  for (const scene of scenes) {
    const option = document.createElement('option');
    option.value = scene.id;option.textContent = `Karte ${scene.id} · ${scene.title}`;picker.append(option);
  }
  function updateNavigation() {
    const index = order.indexOf(current);
    previous.disabled = index <= 0;
    next.disabled = index < 0 || index === order.length-1;
    document.querySelector('#sceneReaderOrder').textContent = `${index+1} von ${order.length} · ${orderLabel}`;
    add.disabled = build.includes(current);
    add.textContent = add.disabled ? 'In deiner Fassung' : 'Zur Fassung hinzufügen';
  }
  function showText() {
    const card = data.cards[current];
    const selected = card.variants[Number(variant.value) || 0];
    window.WoyzeckAudio?.stopAll(text);
    text.replaceChildren();
    if(window.WoyzeckAudio)text.append(window.WoyzeckAudio.forCard(current));
    for (const ref of selected.refs) {
      const source = data.sources[ref];
      const section = document.createElement('section');section.className = 'reader-source-scene';
      const header = document.createElement('header');
      const heading = document.createElement('h3');heading.textContent = ref;
      const link = document.createElement('a');link.href = source.source;link.target = '_blank';link.rel = 'noreferrer';
      const pages = source.segments.map(segment => segment.page);
      link.textContent = `Quelle: MBA 7.2, S. ${pages.length === 1 ? pages[0] : pages[0]+'–'+pages.at(-1)}`;
      header.append(heading,link);section.append(header);
      for (const segment of source.segments) {
        const page = document.createElement('div');page.className = 'reader-printed-page';
        const label = document.createElement('p');label.className = 'reader-page-label';label.textContent = `MBA 7.2 · Seite ${segment.page}`;
        const original = document.createElement('div');original.className = 'reader-original';
        // HTML is generated locally from the edition's text nodes through an escaping whitelist.
        original.innerHTML = segment.html;
        original.dataset.ref = ref;original.dataset.page = segment.page;
        page.append(label,original);section.append(page);
      }
      text.append(section);
    }
    selectedEvidence = null;updateSelectionControls();renderEvidence();
    body.scrollTop = 0;
  }
  function updateSelectionControls() {
    markSelection.disabled = !selectedEvidence;
    useSelection.disabled = !selectedEvidence || !build.length;
    markSelection.textContent = selectedEvidence && sceneEvidence.some(entry=>sceneEvidenceKey(entry)===sceneEvidenceKey(selectedEvidence)) ? 'Textstelle ist markiert' : 'Textstelle markieren';
    selectionStatus.textContent = selectedEvidence ? `Ausgewählt: «${selectedEvidence.quote}»` : 'Wähle im Originaltext eine Stelle mit der Maus oder per Tastatur aus.';
    evidenceStatus.textContent = build.length ? '' : 'Füge zuerst eine Szene zu deiner Fassung hinzu, um Belege in deine Deutung zu übernehmen. Markieren ist bereits möglich.';
  }
  function captureSelection() {
    if (!dialog.open) return;
    const selection = window.getSelection();
    if (!selection.rangeCount || selection.isCollapsed) return;
    const range = selection.getRangeAt(0);
    const originals = [...text.querySelectorAll('.reader-original')];
    if (!originals.some(el=>el.contains(range.startContainer)) || !originals.some(el=>el.contains(range.endContainer))) return;
    const parts = [], quotes = [];
    for (const original of originals) {
      if (!range.intersectsNode(original)) continue;
      const fragment = document.createRange();fragment.selectNodeContents(original);
      if (original.contains(range.startContainer)) fragment.setStart(range.startContainer,range.startOffset);
      if (original.contains(range.endContainer)) fragment.setEnd(range.endContainer,range.endOffset);
      const prefix = document.createRange();prefix.selectNodeContents(original);prefix.setEnd(fragment.startContainer,fragment.startOffset);
      const quote = fragment.toString();if (!quote.length) continue;
      parts.push({ref:original.dataset.ref,page:Number(original.dataset.page),start:prefix.toString().length,end:prefix.toString().length+quote.length});quotes.push(quote);
    }
    const quote = quotes.join('\n').trim();
    if (!quote) return;
    if (quote.length>12000) {selectedEvidence=null;updateSelectionControls();selectionStatus.textContent='Wähle eine kürzere Textstelle (höchstens 12 000 Zeichen).';return;}
    selectedEvidence={card:current,variant:Number(variant.value),parts,quote};updateSelectionControls();
  }
  function highlightEvidence() {
    for (const original of text.querySelectorAll('.reader-original')) {
      original.querySelectorAll('mark').forEach(mark=>mark.replaceWith(...mark.childNodes));original.normalize();
      const intervals=sceneEvidence.filter(entry=>entry.card===current && entry.variant===Number(variant.value)).flatMap(entry=>entry.parts).filter(part=>part.ref===original.dataset.ref && part.page===Number(original.dataset.page));
      const walker=document.createTreeWalker(original,NodeFilter.SHOW_TEXT);const nodes=[];let offset=0,node;
      while ((node=walker.nextNode())) {nodes.push({node,start:offset,end:offset+node.length});offset+=node.length;}
      for (const item of nodes) {
        const cuts=new Set([0,item.node.length]);
        for (const part of intervals) if(part.start<item.end && part.end>item.start){cuts.add(Math.max(0,part.start-item.start));cuts.add(Math.min(item.node.length,part.end-item.start));}
        const points=[...cuts].sort((a,b)=>a-b);if(points.length===2 && !intervals.some(part=>part.start<=item.start && part.end>=item.end)) continue;
        const fragment=document.createDocumentFragment();
        for(let i=0;i<points.length-1;i++) {
          const start=points[i],end=points[i+1];const value=item.node.data.slice(start,end);
          if(intervals.some(part=>part.start<=item.start+start && part.end>=item.start+end)){const mark=document.createElement('mark');mark.textContent=value;fragment.append(mark);}else fragment.append(document.createTextNode(value));
        }
        item.node.replaceWith(fragment);
      }
    }
  }
  function rememberEvidence(entry) {
    if (!sceneEvidence.some(saved=>sceneEvidenceKey(saved)===sceneEvidenceKey(entry))) {sceneEvidence.push(entry);persistWorkshop();}
  }
  function adoptEvidence(entry) {
    if (!build.length) return;
    rememberEvidence(entry);
    const target=document.querySelector('#sceneEvidenceTarget').value;
    const input=target==='reading' ? montageReadingInput : montageEvidenceInput;
    const citation=sceneEvidenceCitation(entry);
    input.value+=(input.value.trim() ? '\n\n' : '')+citation+'\n';
    input.dispatchEvent(new Event('input',{bubbles:true}));
    renderEvidence();updateSelectionControls();
    evidenceStatus.textContent=`Beleg mit Quelle in «${target==='reading'?'Meine Deutung':'Textbelege und Begründung'}» übernommen. Ergänze dort, was die Stelle für deine Deutung zeigt.`;
  }
  function renderEvidence() {
    highlightEvidence();
    const list=document.querySelector('#savedSceneEvidence');list.replaceChildren();
    const entries=sceneEvidence.filter(entry=>entry.card===current && entry.variant===Number(variant.value));
    if(!entries.length){const empty=document.createElement('p');empty.textContent='Für diesen Arbeitsstand hast du noch keine Textstelle markiert.';list.append(empty);}
    for(const entry of entries){
      const item=document.createElement('article');const quote=document.createElement('blockquote');quote.textContent=entry.quote;
      const source=document.createElement('p');source.textContent=[...new Set(entry.parts.map(part=>part.ref))].join(' / ')+' · MBA 7.2, S. '+[...new Set(entry.parts.map(part=>part.page))].join(', ');
      const use=document.createElement('button');use.type='button';use.textContent='Als Beleg übernehmen';use.disabled=!build.length;use.addEventListener('click',()=>adoptEvidence(entry));
      const remove=document.createElement('button');remove.type='button';remove.textContent='Markierung entfernen';remove.addEventListener('click',()=>{sceneEvidence=sceneEvidence.filter(saved=>sceneEvidenceKey(saved)!==sceneEvidenceKey(entry));persistWorkshop();renderEvidence();updateSelectionControls();evidenceStatus.textContent='Markierung entfernt. Bereits übernommene Zitate bleiben in deiner Deutung erhalten.';});
      item.append(quote,source,use,remove);list.append(item);
    }
  }
  document.addEventListener('selectionchange',captureSelection);
  markSelection.addEventListener('click',()=>{if(!selectedEvidence)return;rememberEvidence(selectedEvidence);renderEvidence();updateSelectionControls();evidenceStatus.textContent='Textstelle markiert und gespeichert.';});
  useSelection.addEventListener('click',()=>{if(selectedEvidence)adoptEvidence(selectedEvidence);});
  document.addEventListener('sceneevidencerestore',()=>{selectedEvidence=null;if(dialog.open){renderEvidence();updateSelectionControls();}});
  function choose(id) {
    const scene = sceneById(Number(id));
    if (!scene || !data.cards[scene.id]) return;
    current = scene.id;picker.value = String(current);
    document.querySelector('#sceneReaderTitle').textContent = `Karte ${current} · ${scene.title}`;
    const card = data.cards[current];variant.replaceChildren();
    card.variants.forEach((entry,index) => {const option=document.createElement('option');option.value=index;option.textContent=entry.label;variant.append(option);});
    document.querySelector('#sceneReaderVariantLabel').hidden = card.variants.length === 1;
    note.textContent = card.note;note.hidden = !card.note;
    showText();updateNavigation();
  }
  function readingOrder(id) {
    if (readingContext === 'fassung' && build.includes(id)) {orderLabel='Deine Fassung';return [...build];}
    orderLabel='Materialauswahl';
    const filtered = scenes.filter(sceneMatches).map(scene => scene.id);
    return filtered.includes(id) ? filtered : scenes.map(scene => scene.id);
  }
  window.openSceneReader = (id, context = 'material') => {
    id = Number(id);if (!data.cards[id]) return;
    opener = document.activeElement;readingContext=context;order = readingOrder(id);choose(id);
    if (!dialog.open) dialog.showModal();
    document.querySelector('#closeSceneReader').focus({preventScroll:true});
  };
  picker.addEventListener('change',() => {order=readingOrder(Number(picker.value));choose(picker.value);});
  variant.addEventListener('change',showText);
  previous.addEventListener('click',() => {const index=order.indexOf(current);if(index>0)choose(order[index-1]);});
  next.addEventListener('click',() => {const index=order.indexOf(current);if(index>=0&&index<order.length-1)choose(order[index+1]);});
  add.addEventListener('click',() => {addScene(current);updateNavigation();renderEvidence();updateSelectionControls();});
  document.querySelector('#closeSceneReader').addEventListener('click',() => dialog.close());
  dialog.addEventListener('close',() => {
    window.WoyzeckAudio?.stopAll(dialog);
    const target = opener?.isConnected ? opener : document.querySelector(`[data-read-scene="${current}"]`);
    target?.focus({preventScroll:true});
  });
})();
