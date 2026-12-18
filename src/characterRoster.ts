import { invoke } from "./apiCache";
export const characterKey = (row: string[]) => JSON.stringify([row[1].toLowerCase(), (row[9] || row[2]).toLowerCase()]);
export function mergeRoster(previous: string[][], incoming: string[][]): string[][] {
  const map = new Map<string,string[]>();
  for (const row of [...previous, ...incoming]) {
    if (!Array.isArray(row) || row.length < 10 || !row[1] || !Number.isFinite(Number(row[8]))) continue;
    const key = characterKey(row), old = map.get(key);
    if (!old) { map.set(key,row); continue; }
    const latest = Number(row[8]) >= Number(old[8]) ? row : old;
    const details: Record<string,any> = {};
    for (const entry of [old,row]) {
      try { for (const [kind,snapshot] of Object.entries<any>(JSON.parse(entry[10] || '{}'))) {
        if (snapshot && Array.isArray(snapshot.rows) && (!details[kind] || Number(snapshot.time) >= Number(details[kind].time))) details[kind] = snapshot;
      } } catch {}
    }
    map.set(key,[...latest.slice(0,10),JSON.stringify(details),latest[11] || old[11] || row[11] || "",latest[12] || old[12] || row[12] || ""]);
  }
  // Match a legacy row only to an exact and unique migration marker from the
  // companion. Never infer identity from a first name alone.
  const aliases = new Map<string, number>();
  const alias = (name:string, realm:string, stamp:string) => JSON.stringify([name.toLowerCase(), realm.toLowerCase(), stamp]);
  for (const row of map.values()) {
    const first = row[1].match(/^(\S+)\s+\S/);
    if (!first || !row[12] || !/^\d+$/.test(row[12])) continue;
    const key = alias(first[1],row[2],row[12]);
    aliases.set(key,(aliases.get(key)||0)+1);
  }
  return [...map.values()].filter(row => aliases.get(alias(row[1],row[2],row[8])) !== 1);
}
export function readRoster(key:string):string[][] { try { const rows=JSON.parse(localStorage.getItem(key)||'[]'); return Array.isArray(rows)?mergeRoster([],rows):[]; } catch { return []; } }

export function readRemoved(key:string):Record<string,number> { try { return JSON.parse(localStorage.getItem(key+".removed")||"{}") || {}; } catch { return {}; } }

// Reorder only visible slots, preserving the positions of filtered-out characters.
export function reorderRoster(rows:string[][], visible:string[][], from:string, to:string):string[][] {
  const keys=visible.map(characterKey), a=keys.indexOf(from), b=keys.indexOf(to);
  if(a<0 || b<0 || a===b) return rows;
  const reordered=[...visible]; reordered.splice(b,0,...reordered.splice(a,1));
  const included=new Set(keys); let i=0;
  return rows.map(row=>included.has(characterKey(row))?reordered[i++]:row);
}

export const rosterStorageKey = (id:string,path:string) => `lotus.studio.${id}.characterRoster.${path}`;
const pendingSync = new Map<string,Promise<string[][]>>();
export function syncRoster(id:string,path:string):Promise<string[][]> {
 const key=rosterStorageKey(id,path); const pending=pendingSync.get(key); if(pending)return pending;
 const task=invoke<string[][]>("studio",{path,action:"characters",value:""}).then(incoming=>{
  const removed=readRemoved(key); const rows=mergeRoster(readRoster(key),incoming).filter(x=>Number(x[8])>(removed[characterKey(x)]??-1));
  const serialized=JSON.stringify(rows); if(localStorage.getItem(key)!==serialized){localStorage.setItem(key,serialized);window.dispatchEvent(new CustomEvent("lotus-roster-sync",{detail:key}));} return rows;
 }).finally(()=>pendingSync.delete(key)); pendingSync.set(key,task); return task;
}
