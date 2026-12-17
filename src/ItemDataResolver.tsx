import {useEffect,useState} from 'react';
import {invoke} from './apiCache';
import DOMPurify from 'dompurify';
const qualities=['POOR','COMMON','UNCOMMON','RARE','EPIC','LEGENDARY','ARTIFACT','HEIRLOOM'] as const;
export function itemQuality(value:any):string|undefined {
 const v=value?.type??value?.id??value;
 if(typeof v==='number'||(typeof v==='string'&&/^[0-7]$/.test(v)))return qualities[Number(v)];
 const key=typeof v==='string'?v.toUpperCase():'';
 return qualities.find(q=>q===key);
}
export function itemQualityColor(value:any,fallback='inherit'):string {
 const colors:Record<string,string>={POOR:'#9d9d9d',COMMON:'#ffffff',UNCOMMON:'#1eff00',RARE:'#0070dd',EPIC:'#a335ee',LEGENDARY:'#ff8000',ARTIFACT:'#e6cc80',HEIRLOOM:'#00ccff'};
 return colors[itemQuality(value)??'']??fallback;
}
export function tooltipQuality(html?:string):string|undefined {
 if(!html)return;
 const doc=new DOMParser().parseFromString(html,'text/html');
 const title=doc.body.querySelector('b, strong');
 const cls=title&&Array.from(title.classList).find(c=>/^q[0-7]$/.test(c));
 return cls?qualities[Number(cls.slice(1))]:undefined;
}
export function resolvedQuality(html:string|undefined,fallback:unknown){return tooltipQuality(html)??itemQuality(fallback);}
type ItemData={icon?:string;tooltip?:string;diagnostic?:string};
const cache=new Map<string,{data:ItemData;until:number}>(), pending=new Map<string,Promise<ItemData>>();
export function resolveItem(id:unknown,edition='retail',language='de'):Promise<ItemData>{
 if(!/^[1-9]\d*$/.test(String(id)))return Promise.resolve({});
 const key=JSON.stringify([Number(id),edition,language]);const hit=cache.get(key);if(hit&&hit.until>Date.now())return Promise.resolve(hit.data);const old=pending.get(key);if(old)return old;
 const task:Promise<ItemData>=invoke<ItemData>('wowhead_item_data',{id:Number(id),edition,language}).then(d=>{if(d.diagnostic)console.warn("Item resolver",key,d.diagnostic);if(d.icon&&d.tooltip){if(cache.size>=500)cache.delete(cache.keys().next().value!);cache.set(key,{data:d,until:Date.now()+86400000});}return d;}).catch(error=>{console.warn("Item resolver",key,error);return {};}).finally(()=>pending.delete(key));pending.set(key,task);return task;
}
export function useItemData(id:unknown,edition:string|undefined,language:string,enabled=true){const [data,setData]=useState<ItemData>({});useEffect(()=>{let live=true;setData({});if(enabled)void resolveItem(id,edition,language).then(d=>{if(live)setData(d)});return()=>{live=false}},[id,edition,language,enabled]);return data;}
export function ItemTooltip({html,quality}:{html:string;quality?:unknown}){
 const clean=DOMPurify.sanitize(html,{ALLOWED_TAGS:['table','tbody','tr','td','th','div','span','b','strong','i','br','p','small','a'],ALLOWED_ATTR:['class','align','colspan'],ALLOW_DATA_ATTR:false});
 const doc=new DOMParser().parseFromString(clean,'text/html');
 const q=resolvedQuality(html,quality);
 const title=doc.body.querySelector('b, strong');
 if(q&&title&&Array.from(title.classList).some(c=>/^q[0-7]$/.test(c))){for(const c of Array.from(title.classList))if(/^q[0-7]$/.test(c))title.classList.remove(c);title.classList.add('q'+qualities.indexOf(q as typeof qualities[number]));}
 return <div className="resolved-item-tooltip" dangerouslySetInnerHTML={{__html:doc.body.innerHTML}}/>;}

// The edition-specific Blizzard detail endpoint is independent of Wowhead.
export function useBlizzardItem(id:unknown,edition:string|undefined,region:string|undefined,language:string,enabled=true){
 const [data,setData]=useState<any>();
 useEffect(()=>{let live=true;setData(undefined);if(enabled&&/^[1-9]\d*$/.test(String(id)))void invoke<any>('armory_request',{path:`/v1/studio/${region||'eu'}/item-detail/${id}/${edition==='forever'?'forever':'retail'}/${language}`}).then(r=>{if(live&&r.status===200)setData(r.data);else if(r.status!==200)console.warn('Blizzard item detail',id,edition,r.status)}).catch(e=>console.warn('Blizzard item detail',id,edition,e));return()=>{live=false}},[id,edition,region,language,enabled]);return data;
}
export function weaponLines(d:any):string[]{
 const w=d?.weapon||{};const display=(v:any)=>typeof v==='string'?v:typeof v?.display_string==='string'?v.display_string:'';
 return [display(w.damage),display(w.attack_speed),display(w.dps),display(d?.durability),display(d?.sell_price)].filter(Boolean);
}
