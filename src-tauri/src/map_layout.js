(() => {
 if (location.hostname !== 'wowmap.gg' || !location.pathname.startsWith('/maps/')) return;
 if (window.__lotusMapExpanded) return;
 window.__lotusMapExpanded = true;
 const set = (el,k,v) => { if(el.style.getPropertyValue(k)!==v || el.style.getPropertyPriority(k)!=='important') el.style.setProperty(k,v,'important'); };
 let pending=false;
 function expand() {
  const map=document.querySelector('.leaflet-container,.maplibregl-map,.mapboxgl-map,[id="map"],canvas.ol-layer');
  if(!map) return;
  let pane=map;
  while(pane.parentElement && pane.parentElement!==document.body){
   const parent=pane.parentElement,r=pane.getBoundingClientRect();
   const children=Array.from(parent.children).filter(el=>el instanceof HTMLElement);
   const right=children.filter(el=>{
    if(el===pane) return false;
    const b=el.getBoundingClientRect();
    return b.width>=100 && b.height>=innerHeight*.35 && b.left>=r.right-12 && Math.abs(b.top-r.top)<100;
   });
   if(right.length && r.height>=innerHeight*.35){
    right.forEach(el=>{el.dataset.lotusMapHidden='1';set(el,'display','none');});
    const visible=children.filter(el=>el.dataset.lotusMapHidden!=='1' && getComputedStyle(el).display!=='none');
    const widths=visible.map(el=>el===pane?'minmax(0,1fr)':`${el.getBoundingClientRect().width}px`);
    if(getComputedStyle(parent).display.includes('grid')) set(parent,'grid-template-columns',widths.join(' '));
    set(pane,'flex','1 1 0%');set(pane,'min-width','0');set(pane,'max-width','none');set(pane,'width','auto');
    requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));
    break;
   }
   pane=parent;
  }
 }
 const schedule=()=>{if(!pending){pending=true;setTimeout(()=>{pending=false;if(!document.hidden)expand();},200);}};
 new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
 window.addEventListener('load',schedule);window.addEventListener('resize',schedule);
 schedule();
})();
