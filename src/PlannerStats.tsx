import { BoundedCache } from "./boundedCache";
import {retailTooltip} from "./retailTooltip";
import {useEffect,useState,useRef,useId} from "react";
import {createPortal} from "react-dom";
import { invoke } from "./apiCache";
import {rankDescription} from "./rankDescription";
import {translate} from './i18n';
export type PlannerEffect={id:number;name:string;description:string;icon?:string;spellId?:number;rank?:number;max?:number;rankTexts?:string[];region?:string;retail?:boolean};
export function PlannerStats({language,used,limit,learned,full,active,passive,effects=[]}:{language:string;used:number;limit:number;learned:number;full:number;active?:number;passive?:number;effects?:PlannerEffect[];learnedEffects?:PlannerEffect[]}){
 const t=(s:string)=>translate(language,s); const fmt=new Intl.NumberFormat(language);
 const stats:[string,number][]=[['Erlernte Talente',learned],['Maximierte Talente',full]];
 if(active!==undefined)stats.push(['Aktive Fähigkeiten',active]);if(passive!==undefined)stats.push(['Passive Talente',passive]);
 return <section className="planner-stats glass">
  <h3>{t('Build-Statistiken')}</h3>
  <div className="planner-stat-grid">
   <div className="planner-points"><small>{t('Verbleibende Talentpunkte')}</small><strong>{fmt.format(Math.max(0,limit-used))}<small> / {fmt.format(limit)}</small></strong><progress max={Math.max(1,limit)} value={Math.min(limit,Math.max(0,used))} aria-label={t('Punkte')}/></div>
   {stats.map(([label,value])=><div key={label}><small>{t(label)}</small><strong>{fmt.format(value)}</strong></div>)}
  </div>
  {effects.length>0&&<div className="planner-effects"><h4>{t('Direkte Attributboni')}</h4><div className="planner-bonus-grid">{effects.map(e=><div className="planner-bonus" key={e.id}><span>{t(e.name)}</span><strong>{e.description}</strong></div>)}</div></div>}
  <small className="planner-note">{t('Nur Talentwerte; keine Charakterwerte oder DPS-Simulation.')}</small>
 </section>
}

const localizedTips=new BoundedCache<string,{name?:string;description?:string}>(256);
export function LearnedTalent({effect:e,language}:{effect:PlannerEffect;language:string}){
 const [open,setOpen]=useState(false),[local,setLocal]=useState<{key:string;name?:string;description?:string}|null>(null);
 const anchor=useRef<HTMLElement>(null),tip=useRef<HTMLDivElement>(null),id=useId();
 const key=JSON.stringify([e.retail,e.region,e.spellId,language]);
 useEffect(()=>{if(!e.spellId)return;let live=true;const cached=localizedTips.get(key);if(cached){setLocal({key,...cached});return;}
 const timer=window.setTimeout(async()=>{try{let data:{name?:string;description?:string};if(e.retail){const raw=await invoke<string>('studio_tooltip',{spell:e.spellId,language});const lines=retailTooltip(raw);data={name:lines.length>1?lines.shift():undefined,description:lines.join('\n')};}else{const r=await invoke<{status:number;data:typeof data}>('armory_request',{path:`/v1/forever/${e.region}/${'spell'}/${e.spellId}/${language}`});if(r.status!==200)return;data=r.data;}if(!data)return;localizedTips.set(key,data);if(live)setLocal({key,...data});}catch{}},0);return()=>{live=false;clearTimeout(timer)};},[key,e.spellId,e.region,e.retail,language]);
 const resolved=local?.key===key?local:localizedTips.get(key);const name=resolved?.name||translate(language,e.name);const description=e.rankTexts?rankDescription(e.rankTexts,e.rank||0,resolved?.description):resolved?.description||e.description;
 useEffect(()=>{if(!open)return;const position=()=>{const a=anchor.current?.getBoundingClientRect(),b=tip.current;if(!a||!b)return;const r=b.getBoundingClientRect();b.style.left=Math.max(8,Math.min(window.innerWidth-r.width-8,a.right+8+r.width<=window.innerWidth?a.right+8:a.left-r.width-8))+'px';b.style.top=Math.max(8,Math.min(window.innerHeight-r.height-8,a.top))+'px';};position();const observer=new ResizeObserver(position);if(tip.current)observer.observe(tip.current);const close=()=>setOpen(false);window.addEventListener('scroll',close,true);window.addEventListener('resize',close);return()=>{observer.disconnect();window.removeEventListener('scroll',close,true);window.removeEventListener('resize',close)};},[open,description]);
 return <article ref={anchor} tabIndex={0} aria-describedby={open?id:undefined} onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)} onFocus={()=>setOpen(true)} onBlur={()=>setOpen(false)} onKeyDown={ev=>{if(ev.key==='Escape')setOpen(false)}} className="planner-learned-talent retail-learned"><img key={e.icon} src={'https://wow.zamimg.com/images/wow/icons/medium/'+encodeURIComponent(e.icon||'inv_misc_questionmark')+'.jpg'} alt="" onError={ev=>{if(!ev.currentTarget.src.endsWith('/inv_misc_questionmark.jpg'))ev.currentTarget.src='https://wow.zamimg.com/images/wow/icons/medium/inv_misc_questionmark.jpg';}}/><div><strong>{name}</strong>{e.rank!==undefined&&<small> · {e.rank}/{e.max}</small>}</div>{open&&createPortal(<div ref={tip} id={id} role="tooltip" className="wow-tip planner-learned-tip"><b>{name}</b>{e.rank!==undefined&&<div>{e.rank}/{e.max}</div>}<div className="learned-tip-body">{description.split("\n").filter(Boolean).map((line,i)=><p key={i}>{line}</p>)}</div></div>,document.body)}</article>;
}
