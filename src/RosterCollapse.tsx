import {useId,useState,useEffect,useRef,useLayoutEffect,type ReactNode} from 'react';
import {ChevronDown} from 'lucide-react';
import './roster-collapse.css';
export function RosterCollapse({storageKey,label,children}:{storageKey:string;label:string;children:ReactNode}){
 const id=useId(); const content=useRef<HTMLDivElement>(null);
 const [animating,setAnimating]=useState(false);
 const [open,setOpen]=useState(()=>{try{return localStorage.getItem(storageKey)!=='closed'}catch{return true}});
 useEffect(()=>{try{localStorage.setItem(storageKey,open?'open':'closed')}catch{}; content.current?.toggleAttribute('inert',!open)},[open,storageKey]);
 useLayoutEffect(()=>{if(!animating)return; const timer=window.setTimeout(()=>setAnimating(false),240);return ()=>window.clearTimeout(timer)},[animating,open]);
 return <><div id={id} ref={content} className={'roster-collapse-content'+(open?' is-open':'')+(animating?' is-animating':'')} aria-hidden={!open}><div className="roster-collapse-inner">{children}</div></div><button type="button" className="roster-collapse-toggle" aria-label={label} aria-expanded={open} aria-controls={id} onClick={()=>{setAnimating(true);setOpen(v=>!v)}}><ChevronDown size={16} aria-hidden="true"/></button></>;
}
