/* Two independent views of the verified facsimiles already present in the gallery. */
(() => {
  const dialog = document.querySelector('#manuscriptCompareDialog');
  const opener = document.querySelector('#openManuscriptCompare');
  if (!dialog || !opener) return;
  const witnesses = new Map([...document.querySelectorAll('.manuscript-gallery figure')].map(figure => {
    const image = figure.querySelector('img');
    const source = figure.querySelector('.facsimile-credit a');
    return [figure.querySelector('h3').textContent.trim(), {
      src:image.getAttribute('src'), alt:image.alt,
      width:Number(image.getAttribute('width')), height:Number(image.getAttribute('height')),
      source:source.href, credit:source.textContent,
    }];
  }));
  const panels = [...dialog.querySelectorAll('[data-compare-panel]')].map(element => ({
    select:element.querySelector('[data-compare-witness]'),
    zoom:element.querySelector('[data-compare-zoom]'),
    viewport:element.querySelector('[data-compare-viewport]'),
    stage:element.querySelector('[data-compare-stage]'),
    image:element.querySelector('[data-compare-image]'),
    credit:element.querySelector('[data-compare-credit]'),
  }));
  function layout(panel, reset = false) {
    if (!dialog.open) return;
    const {viewport, image, stage} = panel;
    const witness = witnesses.get(panel.select.value);
    if (!witness || !viewport.clientWidth || !viewport.clientHeight) return;
    const old = image.getBoundingClientRect();
    const view = viewport.getBoundingClientRect();
    const cx = !reset && old.width ? Math.max(0,Math.min(1,(view.left+viewport.clientWidth/2-old.left)/old.width)) : .5;
    const cy = !reset && old.height ? Math.max(0,Math.min(1,(view.top+viewport.clientHeight/2-old.top)/old.height)) : .5;
    const fit = Math.max(1,Math.min(viewport.clientWidth-24,(viewport.clientHeight-24)*witness.width/witness.height));
    const width = fit*Number(panel.zoom.value)/100;
    const height = width*witness.height/witness.width;
    const sw = Math.max(viewport.clientWidth,width+24);
    const sh = Math.max(viewport.clientHeight,height+24);
    const left = (sw-width)/2, top = (sh-height)/2;
    stage.style.width = `${sw}px`; stage.style.height = `${sh}px`;
    Object.assign(image.style,{width:`${width}px`,height:`${height}px`,left:`${left}px`,top:`${top}px`});
    viewport.scrollLeft = left+cx*width-viewport.clientWidth/2;
    viewport.scrollTop = top+cy*height-viewport.clientHeight/2;
  }
  function choose(panel) {
    const witness = witnesses.get(panel.select.value);
    if (!witness) return;
    panel.image.src = witness.src; panel.image.alt = witness.alt;
    panel.zoom.value = '100';
    const link = document.createElement('a');
    link.href = witness.source; link.target = '_blank'; link.rel = 'noreferrer';
    link.textContent = `${panel.select.value} · ${witness.credit}`;
    panel.credit.replaceChildren(link);
    layout(panel,true);
  }
  for (const panel of panels) {
    panel.select.addEventListener('change',() => choose(panel));
    panel.zoom.addEventListener('change',() => layout(panel));
    let drag;
    panel.viewport.addEventListener('pointerdown',event => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || event.target !== panel.image) return;
      event.preventDefault();panel.viewport.focus({preventScroll:true});
      drag = {x:event.clientX,y:event.clientY,left:panel.viewport.scrollLeft,top:panel.viewport.scrollTop};
      panel.viewport.setPointerCapture(event.pointerId);panel.viewport.classList.add('is-dragging');
    });
    panel.viewport.addEventListener('pointermove',event => {
      if (!drag) return;
      panel.viewport.scrollLeft = drag.left-(event.clientX-drag.x);
      panel.viewport.scrollTop = drag.top-(event.clientY-drag.y);
    });
    const stop = () => {drag = null;panel.viewport.classList.remove('is-dragging');};
    panel.viewport.addEventListener('pointerup',stop);
    panel.viewport.addEventListener('pointercancel',stop);
    panel.viewport.addEventListener('lostpointercapture',stop);
  }
  opener.addEventListener('click',() => {
    dialog.showModal();panels.forEach(choose);
    requestAnimationFrame(() => panels.forEach(panel => layout(panel,true)));
  });
  document.querySelector('#closeManuscriptCompare').addEventListener('click',() => dialog.close());
  document.querySelector('#resetManuscriptCompare').addEventListener('click',() => {
    panels.forEach(panel => {panel.zoom.value = '100';layout(panel,true);});
  });
  dialog.addEventListener('close',() => opener.focus({preventScroll:true}));
  new ResizeObserver(() => panels.forEach(panel => layout(panel))).observe(dialog);
})();
