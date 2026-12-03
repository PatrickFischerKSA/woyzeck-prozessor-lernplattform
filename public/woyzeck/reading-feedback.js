/* Formative feedback stays local; example answers never replace learner entries. */
(() => {
  const model=window.WoyzeckReadingFeedback,solutions=window.WoyzeckReadingSolutions;
  if(!model||!solutions)return;
  const fields=[['evidence','Textbeleg'],['reading','Deutung'],['counter','Gegenprobe']];
  const refreshers=[];
  for(const station of guidedReadingStations){
    const article=document.querySelector(`.reading-station[data-station="${station.id}"]`),solution=solutions[station.id];if(!article||!solution)continue;
    const inputs={},outputs={},touched=new Set();let timer;
    for(const [field,label] of fields){
      const input=document.querySelector(`#guided-${station.id}-${field}`);inputs[field]=input;
      const feedback=document.createElement('section');feedback.id=`guided-feedback-${station.id}-${field}`;feedback.className='reading-field-feedback';feedback.hidden=true;feedback.setAttribute('aria-live','polite');feedback.setAttribute('aria-atomic','true');
      const heading=document.createElement('h3');heading.textContent=`Sofortfeedback · ${label}`;const list=document.createElement('ul');feedback.append(heading,list);input.closest('label').after(feedback);outputs[field]={feedback,list};
      const hint=input.previousElementSibling;hint.id=`guided-help-${station.id}-${field}`;input.setAttribute('aria-describedby',`${hint.id} ${feedback.id}`);
      input.addEventListener('input',()=>{touched.add(field);clearTimeout(timer);timer=setTimeout(refresh,350);});
    }
    const intro=document.createElement('p');intro.className='reading-feedback-explanation';intro.textContent='Sofortfeedback erscheint beim Schreiben. Es prüft Zitatwortlaut, Szenen- und Seitenangaben sowie den Aufbau deiner Antwort. Vergleiche deine Deutung zusätzlich mit dem begründeten Lösungsvorschlag.';
    article.querySelector('ol').after(intro);
    function refresh(){
      const entries=Object.fromEntries(fields.map(([field])=>[field,inputs[field].value]));
      for(const [field] of fields){
        const {feedback,list}=outputs[field];const visible=touched.has(field)||entries[field].trim().length>0;feedback.hidden=!visible;if(!visible)continue;
        const items=model.analyze(station,field,entries);const signature=JSON.stringify(items);if(list.dataset.result===signature)continue;
        list.dataset.result=signature;list.replaceChildren();
        for(const item of items){const li=document.createElement('li');li.className=`feedback-${item.kind}`;const label=document.createElement('strong');label.textContent={check:'Festgestellt: ',hint:'Nächster Schritt: ',reflection:'Zum Weiterprüfen: ',review:'Bitte prüfen: '}[item.kind];li.append(label,document.createTextNode(item.text));list.append(li);}
      }
    }
    const actions=document.createElement('div');actions.className='reading-feedback-actions';
    const check=document.createElement('button');check.type='button';check.textContent='Alle drei Felder prüfen';
    const toggle=document.createElement('button');toggle.type='button';toggle.textContent='Lösungsvorschlag aufdecken';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls',`reading-solution-${station.id}`);
    const status=document.createElement('p');status.className='reading-check-status';status.setAttribute('role','status');
    actions.append(check,toggle);const proceed=article.querySelector('.reading-proceed');proceed.before(actions,status);
    const panel=document.createElement('section');panel.id=`reading-solution-${station.id}`;panel.className='reading-solution';panel.hidden=true;panel.setAttribute('aria-labelledby',`reading-solution-title-${station.id}`);
    const title=document.createElement('h3');title.id=`reading-solution-title-${station.id}`;title.textContent='Ein möglicher Lösungsweg';
    const notice=document.createElement('p');notice.className='reading-solution-notice';notice.textContent='Dieser Vorschlag zeigt eine begründete Lesart. Andere Deutungen sind möglich, wenn sie sich am Text prüfen lassen. Vergleiche mit deiner Antwort und halte auch Widersprüche fest.';panel.append(title,notice);
    const heading=document.createElement('h4');heading.textContent='Beobachtung und passende Textbelege';const observation=document.createElement('p');observation.textContent=solution.observation;panel.append(heading,observation);
    const quotes=document.createElement('div');quotes.className='reading-solution-quotes';
    for(const source of solution.quotes){const figure=document.createElement('figure');const quote=document.createElement('blockquote');quote.textContent=`«${source.quote}»`;const caption=document.createElement('figcaption');const link=document.createElement('a');link.href=`assets/woyzeck-lesefassung.pdf#page=${source.page}`;link.target='_blank';link.rel='noreferrer';link.textContent=`PDF-Szene ${source.scene}, S. ${source.page}`;caption.append(link);figure.append(quote,caption);quotes.append(figure);}
    panel.append(quotes);
    solution.interpretations.forEach((text,index)=>{const h=document.createElement('h4');h.textContent=`Deutung zur ${index===0?'ersten':'zweiten'} Leitfrage`;const p=document.createElement('p');p.textContent=text;panel.append(h,p);});
    const counterTitle=document.createElement('h4');counterTitle.textContent='Gegenprobe und Grenzen';const counter=document.createElement('p');counter.textContent=solution.counter;panel.append(counterTitle,counter);status.after(panel);
    check.addEventListener('click',()=>{clearTimeout(timer);fields.forEach(([field])=>touched.add(field));refresh();status.textContent='Die Rückmeldung steht direkt unter deinen drei Antwortfeldern.';outputs.evidence.feedback.scrollIntoView({block:'nearest',behavior:'smooth'});});
    toggle.addEventListener('click',()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));toggle.textContent=panel.hidden?'Lösungsvorschlag aufdecken':'Lösungsvorschlag wieder schliessen';});
    refreshers.push(()=>{clearTimeout(timer);touched.clear();status.textContent='';panel.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.textContent='Lösungsvorschlag aufdecken';refresh();});
    refresh();
  }
  document.addEventListener('manuscriptrestore',()=>refreshers.forEach(refresh=>refresh()));
})();
