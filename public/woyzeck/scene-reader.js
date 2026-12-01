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
    text.replaceChildren();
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
        page.append(label,original);section.append(page);
      }
      text.append(section);
    }
    body.scrollTop = 0;
  }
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
  add.addEventListener('click',() => {addScene(current);updateNavigation();});
  document.querySelector('#closeSceneReader').addEventListener('click',() => dialog.close());
  dialog.addEventListener('close',() => {
    const target = opener?.isConnected ? opener : document.querySelector(`[data-read-scene="${current}"]`);
    target?.focus({preventScroll:true});
  });
})();
