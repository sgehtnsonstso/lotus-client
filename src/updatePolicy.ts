export const folderKey=(f:string)=>f.replace(/\.disabled$/i,'').toLowerCase()
export const policyKey=(profile:string)=>'lotus-update-exclusions:'+profile
export function readPolicy(profile:string):string[]{
 const data=JSON.parse(localStorage.getItem(policyKey(profile))||'[]')
 return Array.isArray(data)?data.filter(x=>typeof x==='string'):[]
}
type Entry={folder:string;curseforge_id?:number|null}
export function blockedProjects(skip:string[],roots:Entry[],groups:Map<string,Entry[]>,metadata:Record<string,{id:number}>,managed:{mod_id:number;folders:string[]}[],lookup:(a:any)=>number|undefined){
 const ids=new Set<number>()
 if(!skip.length)return ids
 const folders=new Set(skip)
 for(const root of roots)if(folders.has(folderKey(root.folder))){
   for(const a of [root,...(groups.get(root.folder)||[])]){
     folders.add(folderKey(a.folder))
     for(const id of [a.curseforge_id,lookup(a)])if(id!=null)ids.add(id)
   }
 }
 for(const [folder,mod] of Object.entries(metadata))if(folders.has(folderKey(folder)))ids.add(mod.id)
 for(const m of managed)if(m.folders.some(f=>folders.has(folderKey(f))))ids.add(m.mod_id)
 return ids
}

export function updateAction(locked:boolean, source:'single'|'batch'){
 return !locked?'install':source==='single'?'explain':'skip'
}
