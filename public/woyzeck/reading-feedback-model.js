/* Local source and writing checks. Suggestions are not an automatic literature grade. */
(() => {
  const book=window.WoyzeckGuidedScenes;
  function plain(html){return html.replace(/<\/(?:p|div|section)>|<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,'').replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi,(_,entity)=>{
    if(entity[0]==='#'){const n=entity[1].toLowerCase()==='x'?parseInt(entity.slice(2),16):Number(entity.slice(1));return n>=0&&n<=0x10ffff?String.fromCodePoint(n):'';}
    return {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '}[entity.toLowerCase()]||'';
  });}
  function words(text){return (text.normalize('NFKC').toLowerCase().replace(/ß/g,'ss').replace(/[\[\]’‘']/g,'').match(/[\p{L}\p{N}]+/gu)||[]);}
  const sources=Object.entries(book).map(([number,segments])=>{
    const tokens=[],pages=[];for(const segment of segments){const part=words(plain(segment.html));tokens.push(...part);pages.push(...part.map(()=>segment.page));}
    return {scene:Number(number),tokens,pages};
  });
  function locate(tokens,fragment,from=0){
    outer:for(let i=from;i<=tokens.length-fragment.length;i++){for(let j=0;j<fragment.length;j++)if(tokens[i+j]!==fragment[j])continue outer;return i;}return -1;
  }
  function checkQuote(quote){
    const fragments=quote.split(/\[\s*(?:…|\.{3,})\s*\]|…|\.{3,}/u).map(words).filter(part=>part.length);
    const size=fragments.reduce((sum,part)=>sum+part.length,0),hits=[];
    if(size<2)return {quote,size,hits};
    for(const source of sources){
      let first=locate(source.tokens,fragments[0]);
      while(first>=0){
        let cursor=first+fragments[0].length,ok=true;
        for(const part of fragments.slice(1)){const next=locate(source.tokens,part,cursor);if(next<0){ok=false;break;}cursor=next+part.length;}
        if(ok){hits.push({scene:source.scene,pages:[...new Set(source.pages.slice(first,cursor))]});break;}
        first=locate(source.tokens,fragments[0],first+1);
      }
    }
    return {quote,size,hits};
  }
  function quotations(text){return [...text.matchAll(/«([^»]+)»|„([^“]+)“|“([^”]+)”|"([^"]+)"/gu)].map(match=>match.slice(1).find(value=>value!==undefined)).filter(value=>words(value).length);}
  function references(text,type){
    const regex=type==='scene'?/\b(?:pdf[-‑–\s]*)?(?:szenen?|sz\.)\s*(\d{1,2})(?:\s*[–-]\s*(\d{1,2}))?/giu:/\b(?:s\.|seiten?)\s*(\d{1,3})(?:\s*[–-]\s*(\d{1,3}))?/giu;
    const found=[];for(const match of text.matchAll(regex)){const a=Number(match[1]),b=match[2]?Number(match[2]):a;for(let n=a;n<=Math.min(b,a+30);n++)found.push(n);}
    return [...new Set(found)];
  }
  const where=hit=>`PDF-Szene ${hit.scene}, S. ${hit.pages.join('–')}`;
  function sourceChecks(value){
    const items=[],scenes=references(value,'scene'),pages=references(value,'page'),quotes=quotations(value).map(checkQuote);
    if(scenes.length&&pages.length)items.push({kind:'check',text:'Szenen- und Seitenangabe sind vorhanden.'});
    else items.push({kind:'hint',text:`Ergänze ${scenes.length?'die PDF-Seite':pages.length?'die PDF-Szene':'PDF-Szene und Seite'}, damit jemand deine Beobachtung nachlesen kann.`});
    if(scenes.some(n=>n<1||n>27)||pages.some(n=>n<1||n>18))items.push({kind:'review',text:'Diese Lesefassung hat 27 Szenen und 18 Seiten. Prüfe deine Zahlenangaben.'});
    if(!quotes.length)items.push({kind:'hint',text:'Für ein direktes Zitat verwende «…», „…“ oder "…". Eine genaue eigene Textbeobachtung ist ebenfalls möglich; benenne dann die konkrete Rede oder Handlung.'});
    for(const quote of quotes.slice(0,3)){
      const brief=quote.quote.length>180?quote.quote.slice(0,177)+"…":quote.quote;
      if(quote.size<2){items.push({kind:'hint',text:`«${brief}» ist als Einzelwort schwer zuzuordnen. Ergänze den Zusammenhang.`});continue;}
      if(!quote.hits.length){items.push({kind:'review',text:`«${brief}» wurde in der PDF nicht im gleichen Wortlaut gefunden. Prüfe Schreibweise und Auslassungen; kennzeichne eine eigene Wiedergabe als Paraphrase.`});continue;}
      const fitting=quote.hits.filter(hit=>(!scenes.length||scenes.includes(hit.scene))&&(!pages.length||hit.pages.every(page=>pages.includes(page))));
      if(!fitting.length)items.push({kind:'review',text:`Der Wortlaut «${brief}» ist nachweisbar bei ${where(quote.hits[0])}. Prüfe, ob deine Fundstelle dazu passt.`});
      else items.push({kind:'check',text:`Wortlaut nachweisbar: «${brief}» (${where(fitting[0])}). Prüfe auch die Sprecherzuordnung und den Zusammenhang.`});
    }
    return items;
  }
  function analyze(station,field,entries){
    const solution=window.WoyzeckReadingSolutions[station.id],value=(entries[field]||'').trim(),items=[];
    if(field==='evidence')return value?sourceChecks(value):[{kind:'hint',text:'Beginne mit einer konkreten Rede, Handlung oder Regieanweisung. Ergänze PDF-Szene und Seite; ein kurzes Zitat macht den Beleg überprüfbar.'}];
    if(field==='reading'){
      if(!value)return [{kind:'hint',text:solution.readingHint}];
      if(!entries.evidence?.trim())items.push({kind:'hint',text:'Zu deiner Deutung fehlt noch dein Eintrag im Feld «Meine Beobachtung mit Textbeleg».'});
      if(/\b(weil|denn|deshalb|daher|dadurch|daran|zeigt|verdeutlicht|spricht)\b|lässt.{0,20}erkennen/iu.test(value))items.push({kind:'reflection',text:'Ein sprachlicher Begründungsansatz ist erkennbar. Prüfe, ob du genau erklärst, wie die konkrete Textstelle deine Deutung stützt.'});
      else items.push({kind:'hint',text:'Verbinde deine Deutung ausdrücklich mit dem Beleg, etwa: «Das lässt sich daran erkennen, dass …» oder «Die Stelle wirkt so, weil …».'});
      items.push({kind:'reflection',text:solution.readingHint});
      const assertions=value.split(/(?<=[.!?])\s+|\n+/u).filter(sentence=>!sentence.includes('?')&&!/bezweifl|bezweif|widerleg|behauptung|fraglich|vielleicht|vermut|nicht sicher|nicht eindeutig|nicht belegt|stimmt nicht|falsch|dagegen/iu.test(sentence));
      if(station.id==='01'&&assertions.some(sentence=>/^\s*(?:ich (?:denke|glaube|meine),?\s*(?:dass\s+)?)?andres\s+(?:hat|zeigt|empfindet)\s+(?:gar\s+|überhaupt\s+)?keine\s+angst\b/iu.test(sentence)))items.push({kind:'review',text:'Prüfe die Beschreibung von Andres an «Ich fürcht mich.» (PDF-Szene 1, S. 1). Ein Gegensatz zu Woyzeck bedeutet nicht, dass Andres ohne Angst bleibt.'});
      if(['07','08'].includes(station.id)&&assertions.some(sentence=>!(/\b(nicht|kein|keine|keinen|offen|unklar)\b/iu.test(sentence))&&(/woyzeck\s+(?:ertrinkt|stirbt|ist\s+(?:tot|ertrunken)|begeht\s+(?:selbstmord|suizid))\b|(?:ertrinkt|stirbt)\s+woyzeck\b/iu.test(sentence))))items.push({kind:'review',text:'Prüfe diese Todesbehauptung: PDF-Szene 25 (S. 17) nennt Messerwerfen und Waschen; in Szene 27 (S. 18) tritt Woyzeck wieder handelnd auf. Welche Textstelle belegt deine weitergehende Aussage?'});
    }else{
      if(!value)return [{kind:'hint',text:solution.counterHint}];
      if(/\b(aber|allerdings|dagegen|obwohl|hingegen|anders|andere|offen|unklar|unsicher|vielleicht|zugleich)\b|nicht eindeutig|\?/iu.test(value))items.push({kind:'reflection',text:'Eine Einschränkung, Alternative oder Frage ist sprachlich erkennbar. Halte fest, welche Textstelle dafür spricht und was sie an deiner ersten Deutung verändert.'});
      else items.push({kind:'hint',text:'Formuliere eine konkrete andere Lesart, eine Grenze deiner Erklärung oder eine offene Frage. Begründe auch diese am Text.'});
      items.push({kind:'reflection',text:solution.counterHint});
    }
    if(quotations(value).length)items.push(...sourceChecks(value).filter(item=>item.kind!=='hint'));
    return items;
  }
  window.WoyzeckReadingFeedback={analyze,checkQuote,quotations,references};
})();
