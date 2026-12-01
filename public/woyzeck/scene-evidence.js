/* Source-anchored quotations survive changing the montage and backup/restore. */
function sceneEvidenceKey(entry) {
  return JSON.stringify([entry.card,entry.variant,entry.parts]);
}
function cleanSceneEvidence(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  return value.slice(0,500).filter(entry => {
    const variant = window.WoyzeckSceneTexts.cards[entry?.card]?.variants[entry.variant];
    if (!variant || !Number.isInteger(entry.card) || !Number.isInteger(entry.variant) || typeof entry.quote !== 'string' || !entry.quote.trim() || entry.quote.length > 12000 || !Array.isArray(entry.parts) || !entry.parts.length || entry.parts.length > 10) return false;
    if (entry.parts.some(part => !variant.refs.includes(part.ref) || !window.WoyzeckSceneTexts.sources[part.ref].segments.some(segment => segment.page === part.page) || !Number.isInteger(part.start) || !Number.isInteger(part.end) || part.start < 0 || part.end <= part.start || part.end > 100000)) return false;
    const actual = entry.parts.map(part=>{
      const segment=window.WoyzeckSceneTexts.sources[part.ref].segments.find(segment=>segment.page===part.page);
      const container=document.createElement('div');container.innerHTML=segment.html;
      if(part.end>container.textContent.length) return null;
      return container.textContent.slice(part.start,part.end);
    });
    if(actual.includes(null) || actual.join('\n').trim() !== entry.quote) return false;
    const key = sceneEvidenceKey(entry);if (seen.has(key)) return false;seen.add(key);return true;
  }).map(entry => ({card:entry.card,variant:entry.variant,quote:entry.quote,parts:entry.parts.map(({ref,page,start,end})=>({ref,page,start,end}))}));
}
let sceneEvidence;
try {sceneEvidence=cleanSceneEvidence(JSON.parse(localStorage.getItem('woyzeckSceneEvidence') || '[]'));} catch {sceneEvidence=[];}
function sceneEvidenceCitation(entry) {
  const refs = [...new Set(entry.parts.map(part=>part.ref))].join(' / ');
  const pages = [...new Set(entry.parts.map(part=>part.page))].join(', ');
  const source = window.WoyzeckSceneTexts.sources[entry.parts[0].ref].source;
  return `«${entry.quote}» (Karte ${entry.card}: ${sceneById(entry.card).title}; ${refs}; MBA 7.2, S. ${pages})\nQuelle: ${source}`;
}
