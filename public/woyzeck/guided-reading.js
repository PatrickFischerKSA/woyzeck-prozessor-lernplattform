/* Reading follows the supplied PDF edition, not the montage card numbering. */
const guidedReadingStations = [
  {id:'01',title:'Zwei Blicke auf dieselbe Welt',scenes:'1–2',pages:'1–2',page:1,focus:'Wahrnehmung und Figurenperspektive',
    questions:['Welche Wahrnehmungen schildert Woyzeck im freien Feld, und wie reagiert Andres darauf? Unterscheide, was auf der Bühne geschieht, von dem, was eine Figur darüber sagt.','Wie verändert sich unser Blick auf Woyzeck, wenn Marie ihn anschliessend am Fenster erlebt? Vergleiche seine Rede mit ihrer Beobachtung und beachte das Kind.'],
    counter:'Welche Reaktion von Andres oder Marie passt nicht zu deiner ersten Beschreibung ihrer Beziehung zu Woyzeck?',tip:'Lege zwei Spalten an: «Figur sagt / nimmt wahr» und «Regieanweisung zeigt». Auch ein Schweigen oder ein Weggehen kann ein Beleg sein.'},
  {id:'02',title:'Sehen, besitzen, dazugehören',scenes:'3–4',pages:'2–4',page:2,focus:'Blicke, Körper und sozialer Rang',
    questions:['Wie sprechen Ausrufer, Unteroffizier und Tambourmajor über Menschen und Tiere? Vergleiche zwei Formulierungen: Wer betrachtet und beurteilt hier wen?','Was bedeuten die Ohrringe und der Spiegel für Marie? Erkläre den Zusammenhang zwischen ihrem Selbstbild, Geld und dem Blick anderer; vergleiche ihre Rede vor und nach Woyzecks Besuch.'],
    counter:'Welche Textstelle widerspricht einer Beschreibung Maries, die sie nur auf Eitelkeit oder Untreue festlegt?',tip:'Unterscheide Maries eigene Wünsche von Urteilen anderer Figuren. In Szene 3 sind Ergänzungen aus unterschiedlichen Handschriften eigens ausgewiesen.'},
  {id:'03',title:'Wer darf über wen bestimmen?',scenes:'5–8',pages:'5–8',page:5,focus:'Sprache, Abhängigkeit und Grenzen',
    questions:['Vergleiche Hauptmann und Doktor: Welche Forderungen stellen sie an Woyzeck, und wie antwortet er? Prüfe an seiner Rede über Geld und Natur, ob er nur zustimmt oder auch widerspricht.','Lies die Begegnung Maries mit dem Tambourmajor genau: Wo zeigen Rede und Regieanweisungen Anziehung, Abwehr oder körperliches Bedrängen? Begründe deine Unterscheidung am Verlauf der Szene.'],
    counter:'Der Doktor behauptet, der Mensch sei frei. Welche Stelle aus diesen vier Szenen stützt oder begrenzt diesen Freiheitsbegriff?',tip:'Achte auf Befehle, Anreden, Unterbrechungen und körperliche Handlungen. Eine Aussage einer Figur ist noch kein Urteil des Dramas.'},
  {id:'04',title:'Was weiss Woyzeck – und was wir?',scenes:'9–12',pages:'8–12',page:8,focus:'Andeutung, Vorführung und Eifersucht',
    questions:['Was teilt der Hauptmann Woyzeck über Marie tatsächlich mit, was deutet er nur an? Vergleiche das mit dem, was Woyzeck später am Wirtshausfenster selbst sieht. Welche Schlüsse zieht er jeweils?','Wie behandeln Doktor beziehungsweise Professor Woyzeck in Gegenwart anderer? Vergleiche die öffentliche Vorführung mit Andres’ Reaktionen auf Woyzecks Unruhe. Welche Formen von Aufmerksamkeit erhält er?'],
    counter:'Wo erlaubt der Text eine andere Erklärung als diejenige, die Woyzeck selbst für seine Wahrnehmungen gibt?',tip:'Notiere getrennt: mitgeteilte Information – eigene Beobachtung – Schlussfolgerung. Die Professorenszene ist hier PDF-Szene 10; in der Montage trägt die entsprechende Karte die Nummer 18.'},
  {id:'05',title:'Zwischen Stimmen und Handlungen',scenes:'13–18',pages:'12–14',page:12,focus:'Zuspitzung, Vorbereitung und Gewissen',
    questions:['Wie verändert sich «immer zu» vom Tanz zur Feld- und Nachtszene? Vergleiche Wortlaut, Sprecher und Situation. Was lässt sich über Woyzecks Erleben sagen, und was bleibt dabei offen?','Stelle Woyzecks Messerkauf und das Verteilen seiner Sachen neben Maries Bibellektüre. Welche Handlungen, Wünsche und Befürchtungen zeigt der Text bei beiden? Vermeide es, Maries Gewissensfragen als Erklärung für die spätere Gewalttat zu behandeln.'],
    counter:'Welche Stelle zeigt Woyzeck als handelnde Figur und erschwert eine Erklärung, nach der er nur von äusseren Kräften gesteuert wird?',tip:'Sammle zuerst Verben und Regieanweisungen. Trenne mögliche Belastungen, konkrete Handlungen und die Frage nach Verantwortung; der Text liefert keine einfache medizinische Diagnose.'},
  {id:'06',title:'Das Märchen und die Gewalttat',scenes:'19–20',pages:'14–15',page:14,focus:'Erzählung, Vorausdeutung und Maries Stimme',
    questions:['Welche Erwartungen an ein Märchen weckt die Erzählung der Grossmutter, und wie werden sie verändert? Prüfe, welche Verbindung zur folgenden Szene du selbst herstellst und woran du sie festmachst.','Wie entwickelt sich das Gespräch vor dem Mord? Verfolge Maries Äusserungen und Woyzecks Reaktionen. Welche Bewegungen, Aufforderungen und Handlungen machen die Gewalt sichtbar?'],
    counter:'Würde das Märchen an einer anderen Stelle dasselbe bedeuten? Nenne eine Wirkung seiner jetzigen Nachbarschaft, die der Text selbst nicht ausdrücklich als Zusammenhang ausspricht.',tip:'Beschreibe die Tat präzise: Wer handelt, wer will gehen, wer ruft um Hilfe? Eine Deutung von Woyzecks Belastungen darf die Perspektive des Opfers nicht ersetzen.'},
  {id:'07',title:'Wer sieht die Tat – und wer sieht weg?',scenes:'21–26',pages:'15–17',page:15,focus:'Spuren, Öffentlichkeit und Sprache über Gewalt',
    questions:['Wie unterscheiden sich die Reaktionen der Leute, Käthes, des Wirts und der Kinder? Untersuche an zwei Beispielen, ob sie nachfragen, deuten, helfen oder zum Zuschauen kommen.','Was versucht Woyzeck mit Messer und Blutspuren zu tun? Vergleiche seine Handlungen mit der Rede vom «schönen Mord» am Schluss dieses Abschnitts. Was wird sichtbar, was gerät aus dem Blick?'],
    counter:'Belegt die Teichszene Woyzecks Tod? Trenne, was ausdrücklich geschieht, von dem, was man ergänzen müsste, um zu diesem Schluss zu kommen.',tip:'In dieser PDF folgt die Kinderszene an Position 23, die Rückkehr zum Tatort an 24 und die Teichszene an 25. Die Montagekarten sind anders nummeriert.'},
  {id:'08',title:'Was bleibt am Ende offen?',scenes:'27 · Rückblick auf 1–26',pages:'18 · Rückblick auf 1–17',page:18,focus:'Schluss, Belegprüfung und eigene Frage',
    questions:['Was sagt Karl wiederholt, und was geschieht gleichzeitig auf der Bühne? Welche Wirkung haben die Reaktion des Kindes und Karls Weggehen mit dem Kind? Begründe, was dieser Schluss klärt und was er offenlässt.','Kehre zu einer deiner früheren Deutungen zurück. Welche zwei Textstellen stützen sie, welche begrenzt sie? Formuliere daraus eine Frage, die du anschliessend mit einer veränderten Szenenfolge untersuchen möchtest.'],
    counter:'Die vorliegende Lesefassung ordnet bereits Szenen. Welche Verbindung hast du beim Lesen für selbstverständlich gehalten, obwohl der Zusammenhang erst durch ihre Nachbarschaft entsteht?',tip:'Formuliere eine untersuchbare Frage, etwa «Wie verändert sich unser Blick auf …, wenn … davor statt danach steht?» Eine offene Frage ist ein Ergebnis der Lektüre.'}
];
(() => {
  const picker=document.querySelector('#readingStationPicker');
  const tasks=document.querySelector('#guidedReadingTasks');
  const pdf=document.querySelector('#guidedReadingText');
  const file='assets/woyzeck-lesefassung.pdf';
  let current=0;
  for(const [index,station] of guidedReadingStations.entries()) {
    const option=document.createElement('option');option.value=index;option.textContent=`${index+1}. ${station.title}`;picker.append(option);
    const article=document.createElement('article');article.className='reading-station';article.dataset.station=station.id;article.hidden=index!==0;
    const focus=document.createElement('p');focus.className='eyebrow';focus.textContent=station.focus;
    const title=document.createElement('h2');title.textContent=station.title;
    const range=document.createElement('p');range.className='reading-range';range.textContent=`PDF-Szenen ${station.scenes} · PDF-Seiten ${station.pages}`;
    const list=document.createElement('ol');for(const question of station.questions){const item=document.createElement('li');item.textContent=question;list.append(item);}
    article.append(focus,title,range,list);
    for(const [field,label,help,placeholder] of [
      ['evidence','Meine Beobachtung mit Textbeleg','Notiere kurze Zitate oder genaue Beobachtungen mit PDF-Szene, Seite und möglichst Zeile.','In PDF-Szene …, S. …, Z. … sagt / tut … Das fällt mir auf: …'],
      ['reading','Meine Deutung','Erkläre den Zusammenhang zwischen deiner Beobachtung und einer der Fragen.','Die Stelle lässt sich so verstehen: … Dafür spricht …'],
      ['counter','Gegenprobe und offene Frage',station.counter,'Eine andere Lesart wäre … Dafür / dagegen spricht … Offen bleibt …']
    ]) {
      const labelNode=document.createElement('label');const id=`guided-${station.id}-${field}`;labelNode.htmlFor=id;labelNode.append(document.createTextNode(label));
      const hint=document.createElement('span');hint.textContent=help;
      const input=document.createElement('textarea');input.id=id;input.dataset.journal=`guided${station.id}${field}`;input.rows=4;input.placeholder=placeholder;
      labelNode.append(hint,input);article.append(labelNode);
    }
    const support=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Hilfe beim Untersuchen';const tip=document.createElement('p');tip.textContent=station.tip;support.append(summary,tip);article.append(support);
    const proceed=document.createElement('button');proceed.type='button';proceed.className='reading-proceed';proceed.textContent=index<guidedReadingStations.length-1 ? `Weiter zu Station ${index+2}` : 'Zur eigenen Montagefrage';
    proceed.addEventListener('click',()=>{if(index<guidedReadingStations.length-1){choose(index+1);document.querySelector('.reading-navigation').scrollIntoView({block:'start'});picker.focus({preventScroll:true});}else document.querySelector('#guidedMontageQuestion').focus();});article.append(proceed);tasks.append(article);
  }
  function choose(index) {
    current=Number(index);const station=guidedReadingStations[current];if(!station)return;
    try{localStorage.setItem('woyzeckReadingStation',JSON.stringify(current));}catch{}
    picker.value=current;
    tasks.querySelectorAll('.reading-station').forEach((article,index)=>article.hidden=index!==current);
    window.WoyzeckAudio?.resetReader();
    pdf.replaceChildren();
    const bounds=station.scenes.match(/^(\d+)(?:–(\d+))?/);const from=Number(bounds[1]),to=Number(bounds[2]||bounds[1]);
    for(let number=from;number<=to;number++) {
      const scene=document.createElement('section');const heading=document.createElement('h3');heading.textContent=`PDF-Szene ${number}`;scene.append(heading);
      for(const segment of window.WoyzeckGuidedScenes[number]) {
        const label=document.createElement('p');label.className='guided-source-page';label.textContent=`PDF-Seite ${segment.page}`;
        const body=document.createElement('div');body.innerHTML=segment.html;scene.append(label,body);
      }
      window.WoyzeckAudio?.attach(scene,number);
      pdf.append(scene);
    }
    pdf.scrollTop=0;
    document.querySelector('#guidedPdfLink').href=`${file}#page=${station.page}`;
    document.querySelector('#readingProgress').textContent=`Station ${current+1} von ${guidedReadingStations.length} · PDF-Szenen ${station.scenes}`;
    document.querySelector('#previousReadingStation').disabled=current===0;
    document.querySelector('#nextReadingStation').disabled=current===guidedReadingStations.length-1;
  }
  picker.addEventListener('change',()=>choose(picker.value));
  document.querySelector('#previousReadingStation').addEventListener('click',()=>choose(current-1));
  document.querySelector('#nextReadingStation').addEventListener('click',()=>choose(current+1));
  const popup=document.querySelector('#guidedPdfDialog');
  const home=document.createComment('Lesefassung im Lektürebereich');pdf.before(home);
  document.querySelector('#expandGuidedPdf').addEventListener('click',()=>{const reader=pdf.closest('.guided-reading-reader')||pdf;window.WoyzeckAudio.preservePlayback(()=>document.querySelector('#guidedPdfDialogContent').append(reader));popup.showModal();});
  document.querySelector('#closeGuidedPdf').addEventListener('click',()=>popup.close());
  popup.addEventListener('close',()=>{const reader=pdf.closest('.guided-reading-reader')||pdf;window.WoyzeckAudio.preservePlayback(()=>home.after(reader));document.querySelector('#expandGuidedPdf').focus({preventScroll:true});});
  document.querySelector('#useReadingQuestion').addEventListener('click',()=>{
    const input=document.querySelector('#guidedMontageQuestion');if(!input.value.trim()){input.focus();return;}
    const target=document.querySelector('#inquiryInput');target.value=input.value;target.dispatchEvent(new Event('input',{bubbles:true}));
    document.querySelector('#readingQuestionStatus').textContent='Deine Frage wurde als Ausgangsfrage für die Montage übernommen.';
  });
  const saved=readStored('woyzeckReadingStation',0);choose(Number.isInteger(saved)&&saved>=0&&saved<guidedReadingStations.length ? saved : 0);
})();
