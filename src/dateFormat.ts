import {useSyncExternalStore} from 'react';
const key='lotus.logs.dateFormat';
const event='lotus-date-format';
export const dateLabels:Record<string,string>={de:'Datumsformat',en:'Date format',fr:'Format de date',es:'Formato de fecha',it:'Formato data',pt:'Formato de data',pl:'Format daty',ru:'Формат даты'};
export const autoLabels:Record<string,string>={de:'Automatisch',en:'Automatic',fr:'Automatique',es:'Automático',it:'Automatico',pt:'Automático',pl:'Automatycznie',ru:'Автоматически'};
const read=()=>localStorage.getItem(key)||'auto';
const subscribe=(fn:()=>void)=>{window.addEventListener(event,fn);window.addEventListener('storage',fn);return()=>{window.removeEventListener(event,fn);window.removeEventListener('storage',fn)}};
export function useDateFormat(){return useSyncExternalStore(subscribe,read)}
export function setDateFormat(v:string){localStorage.setItem(key,v);window.dispatchEvent(new Event(event))}
export function formatDate(value:number,language:string,mode=read()){const d=new Date(value);if(!Number.isFinite(d.getTime()))return '—';const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return mode==='iso'?`${y}-${m}-${day}`:mode==='de'?`${day}.${m}.${y}`:mode==='us'?`${m}/${day}/${y}`:d.toLocaleDateString(language)}
