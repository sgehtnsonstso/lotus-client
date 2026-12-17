import {useEffect,useState,type CSSProperties} from 'react';
import { invoke } from "./apiCache";
import {User,ChevronRight} from 'lucide-react';
import {specName} from './characterSpec';
import './studio-player.css';
const colors=['','#C79C6E','#F58CBA','#ABD473','#FFF569','#FFFFFF','#C41F3B','#0070DE','#69CCF0','#9482C9','#00FF96','#FF7D0A','#A330C9','#33937F'];
const light=['','#79502b','#a52c67','#416b15','#806000','#29243b','#a51a32','#0058a8','#176582','#60439b','#08734a','#a34c00','#8322a0','#176956'];
const levels:Record<string,string>={de:'Stufe',en:'Level',fr:'Niveau',es:'Nivel',it:'Livello',pt:'Nível',pl:'Poziom',ru:'Уровень'};
const label=(v:any):string=>typeof v==='string'?v:typeof v?.name==='string'?v.name:'';
const cache=new Map<string,{profile:any;avatar:string}>();
export function StudioPlayer({region,realm,player,language,portrait,onOpen,member}:{region:string;realm:string;player:string;language:string;portrait?:string;member?:any;onOpen?:(realm:string,player:string,region:string)=>void}){
 const key=`/v1/retail/${region}/character/${encodeURIComponent(realm.trim())}/${encodeURIComponent(player.trim())}`;
 const cacheKey=key+'/'+language;
 const [entry,setEntry]=useState<{profile:any;avatar:string}|undefined>(cache.get(cacheKey));
 useEffect(()=>{let live=true;setEntry(cache.get(cacheKey));if(cache.has(cacheKey))return;const get=async(path:string)=>{let r=await invoke<any>('armory_request',{path:path+'/lang/'+language});if([400,404].includes(r.status))r=await invoke<any>('armory_request',{path});return r.status===200?r.data:null;};Promise.all([get(key).catch(()=>null),get(key+'/character-media').catch(()=>null)]).then(([profile,media])=>{const avatar=media?.assets?.find((x:any)=>x.key==='avatar')?.value;const value={profile,avatar:typeof avatar==='string'&&avatar.startsWith('https://')?avatar:''};if(profile&&value.avatar){if(cache.size>=100)cache.delete(cache.keys().next().value!);cache.set(cacheKey,value);}if(live)setEntry(value);});return()=>{live=false};},[key,language,cacheKey]);
 const p=entry?.profile;const id=Number(p?.character_class?.id??member?.character?.playable_class?.id??member?.playable_class?.id);const name=label(p?.name)||player;const avatar=entry?.avatar||portrait;const details=[(p?.level??member?.character?.level)?`${levels[language]||levels.en} ${p?.level??member?.character?.level}`:'',label(p?.race)||label(member?.character?.race),label(p?.character_class)||label(member?.character?.playable_class),...(!member?[label(member?.specialization)||specName(p),label(p?.faction)]:[])].filter(Boolean);
 return <div className={member?"studio-player run-player":"studio-player"}><button type="button" className="studio-player-link" onClick={()=>onOpen?.(realm,player,region)} disabled={!onOpen}><span className="studio-player-avatar"><User size={28}/>{avatar&&<img key={avatar} src={avatar} alt="" onError={e=>{e.currentTarget.style.display='none'}}/>}</span><span className="studio-player-info"><strong style={{'--player-color':colors[id]||'var(--text)','--player-light':light[id]||'var(--text)'} as CSSProperties}>{name}</strong><span>{[label(p?.realm)||realm,region.toUpperCase(),...(!member?[label(p?.guild)]:[])].filter(Boolean).join(' · ')}</span>{details.length>0&&<span>{details.join(' · ')}</span>}</span>{onOpen&&<ChevronRight size={18}/>}</button></div>;
}
