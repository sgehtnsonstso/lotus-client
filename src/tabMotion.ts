// Use the existing achievement paging timing without changing layout or mounting panels twice.
export async function fadeTabOut(elements: Element[]) {
 if(document.documentElement.dataset.animations==='false'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const animations=elements.filter(el=>el.getClientRects().length>0).map(el=>el.animate([{opacity:1},{opacity:.35}],{duration:110,easing:'cubic-bezier(.2,.7,.2,1)'}));
 await Promise.all(animations.map(a=>a.finished.catch(()=>{})));
}
export function fadeTabIn(elements: Element[]) {
 if(document.documentElement.dataset.animations==='false'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 elements.filter(el=>el.getClientRects().length>0).forEach(el=>el.animate([{opacity:.55},{opacity:1}],{duration:220,easing:'cubic-bezier(.2,.7,.2,1)'}));
}
