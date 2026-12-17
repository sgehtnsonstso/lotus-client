import { invoke as nativeInvoke } from '@tauri-apps/api/core';
type Args = Record<string, unknown>;
type Entry = { value: unknown; time: number; ttl: number; bytes: number };
const minute=60000, day=1440*minute;
const pending=new Map<string,Promise<unknown>>();
const memory=new Map<string,Entry>();
let characterEpoch=0;
let credentialEpoch=0;
// API responses are disposable; keep them in bounded session memory.
try { indexedDB.deleteDatabase('lotus-api-cache-v1'); } catch {}
function stable(v:unknown):unknown {if(Array.isArray(v))return v.map(stable);if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b)).map(([k,x])=>[k,stable(x)]));return v;}
function policy(cmd:string,args:Args):number {
 if(cmd==='armory_request') {const p=String(args.path||'');if(/\/auction/.test(p))return 0;if(/\/character\//.test(p))return 2*minute;if(/\/media\/|\/achievement\/|\/spell\/|\/item-detail\//.test(p))return 7*day;if(/\/realms(?:\/|$)/.test(p))return day;if(/\/logs|\/keys/.test(p))return 2*minute;return 0;}
 return ({get_curseforge_categories:day,get_curseforge_versions:day,search_curseforge:2*minute,list_curseforge_files:2*minute,get_curseforge_description:day,studio_tooltip:7*day,classic_talent_icon:7*day,snapshot_icon:7*day,wowhead_item_sources:day,news_article_details:day,wowhead_news:5*minute,icy_veins_home_news:5*minute,external_news:5*minute,editorial_news:5*minute,get_curseforge_icon:7*day} as Record<string,number>)[cmd]||0;
}
const MAX_BYTES=8*1024*1024, MAX_ENTRIES=180, MAX_ENTRY=512*1024;
let retainedBytes=0;
function remove(key:string){const entry=memory.get(key);if(entry){retainedBytes-=entry.bytes;memory.delete(key);}}
function prune(now:number){for(const [key,e] of memory)if(now-e.time>=e.ttl)remove(key);}
function write(key:string,e:Omit<Entry,'bytes'>){
 // UTF-16 serialized size is an estimate, not the actual JS heap footprint.
 let bytes:number;try{bytes=2*(JSON.stringify(e.value).length+key.length);}catch{return;}
 prune(Date.now());remove(key);if(bytes>MAX_ENTRY)return;
 memory.set(key,{...e,bytes});retainedBytes+=bytes;
 while(memory.size>MAX_ENTRIES||retainedBytes>MAX_BYTES)remove(memory.keys().next().value!);
}
export function invalidateCharacters(){characterEpoch=Date.now();try{localStorage.setItem('lotus.cache.characterEpoch',String(characterEpoch));}catch{}}
function epoch(key:string){try{return Number(localStorage.getItem(key))||0;}catch{return 0;}}
export async function invoke<T>(cmd:string,args:Args={},options?:Parameters<typeof nativeInvoke>[2]):Promise<T>{
 if(cmd==='save_curseforge_key'||cmd==='delete_curseforge_key'){const result=await nativeInvoke<T>(cmd,args,options);credentialEpoch=Date.now();try{localStorage.setItem('lotus.cache.credentialEpoch',String(credentialEpoch));}catch{}return result;}
 const ttl=policy(cmd,args);if(!ttl||options)return nativeInvoke<T>(cmd,args,options);
 const character=cmd==='armory_request'&&String(args.path).includes('/character/');const cf=cmd.includes('curseforge');
 const key=JSON.stringify([cmd,stable(args),cmd=== "news_article_details"?5:["editorial_news","wowhead_news","external_news"].includes(cmd)?4:0,character?Math.max(characterEpoch,epoch('lotus.cache.characterEpoch')):0,cf?Math.max(credentialEpoch,epoch('lotus.cache.credentialEpoch')):0]);
 const existing=pending.get(key);if(existing)return existing as Promise<T>;
 const task=(async()=>{const hit=memory.get(key);if(hit&&Date.now()-hit.time<Math.min(hit.ttl,ttl)){memory.delete(key);memory.set(key,hit);return hit.value as T;}if(hit)remove(key);const value=await nativeInvoke<T>(cmd,args);if(value!==null&&value!==undefined&&value!==''&&(cmd!=='news_article_details'||(value as {status?:string}).status==='article')&&(cmd!=='armory_request'||(value as {status?:number}).status===200))write(key,{value,time:Date.now(),ttl});return value;})();
 pending.set(key,task);try{return await task;}finally{pending.delete(key);}
}
