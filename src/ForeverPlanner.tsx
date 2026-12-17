import {TalentClassIcon} from "./TalentClassIcon";
import {TalentOrder,updateOrder,type OrderStep} from './TalentOrder';
import {rankDescription} from "./rankDescription";
import {foreverBonuses} from './foreverBonuses';
import {PlannerStats} from './PlannerStats';
import {uiText} from "./i18n";
import { talentLabel } from "./i18n";
import {Branch} from './ArmoryTrees';
import {useEffect,useState} from 'react';
import {translate} from './i18n';
import { invoke } from "./apiCache";
type Talent={id:number;tree:number;column:number;row:number;pointsInTreeRequired:number;maxRank:number;spellId:number;name:string;texture:string;ranks:string[]};
type Class={id:number;name:string;trees:{index:number;name:string;texture:string}[];talents:Talent[];arrows:{from:number;to:number;required:boolean}[]};
type Picks=Record<number,number>;
export function ForeverPlanner({language,region,initialBuild,editionControl}:{language:string;prefix:string;region:string;initialBuild?:{id:number;picks:Picks};editionControl?:React.ReactNode}){
 const t=(s:string)=>translate(language,s);const [classes,setClasses]=useState<Class[]>([]),[failed,fail]=useState(false),[id,setId]=useState(initialBuild?.id||1),[picks,setPicks]=useState<Picks>(initialBuild?.picks||{}),[focus,setFocus]=useState(0),[localized,localize]=useState<{name:string;description?:string}|null>(null);
 useEffect(()=>{fetch(import.meta.env.BASE_URL+'forever-trees.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{if(!Array.isArray(d.classes)||!d.classes.length)throw Error();setClasses(d.classes)}).catch(()=>fail(true));},[]);
 const [order,setOrder]=useState<OrderStep[]>([]);
 const c=classes.find(x=>x.id===id)||classes[0];const selected=c?.talents.find(n=>n.id===focus);
 useEffect(()=>{localize(null);if(!selected)return;let live=true;invoke<{status:number;data:{name:string;description?:string}}>('armory_request',{path:`/v1/forever/${region}/spell/${selected.spellId}/${language}`}).then(r=>{if(live&&r.status===200&&r.data?.name)localize(r.data)}).catch(()=>{});return()=>{live=false}},[selected,language,region]);
 if(!c)return <p>{failed?t('Fehler'):'…'}</p>;
 const rank=(n:Talent,p:Picks=picks)=>p[n.id]||0;
 const total=(p:Picks)=>c.talents.reduce((s,n)=>s+rank(n,p),0);
 const valid=(p:Picks)=>total(p)<=51&&c.talents.every(n=>!rank(n,p)||(rank(n,p)<=n.maxRank&&rank(n,p)>0&&c.talents.filter(a=>a.tree===n.tree&&a.row<n.row).reduce((s,a)=>s+rank(a,p),0)>=n.pointsInTreeRequired&&c.arrows.filter(a=>a.to===n.id&&a.required).every(a=>{const parent=c.talents.find(x=>x.id===a.from);return !!parent&&rank(parent,p)===parent.maxRank})));
 const canChange=(n:Talent,d:number,p:Picks=picks)=>{const v=rank(n,p)+d;return v>=0&&v<=n.maxRank&&valid({...p,[n.id]:v})};
 const change=(n:Talent,d:number)=>{if(!canChange(n,d))return;const r=rank(n)+d;setPicks({...picks,[n.id]:r});setOrder(o=>updateOrder(o,n.id,r));};
 return <div className="forever-planner"><PlannerStats language={language} used={total(picks)} limit={51} learned={c.talents.filter(n=>rank(n)>0).length} full={c.talents.filter(n=>rank(n)===n.maxRank).length} effects={foreverBonuses(picks,language)} learnedEffects={c.talents.filter(n=>rank(n)>0).map(n=>({id:n.id,name:n.name,description:n.ranks[rank(n)-1]||"",icon:n.texture,spellId:n.spellId,rank:rank(n),max:n.maxRank,rankTexts:n.ranks,region}))}/><div className="character-actions studio-toolbar">{editionControl}{classes.map(x=><button key={x.id} aria-pressed={x.id===c.id} onClick={()=>{setId(x.id);setPicks({});setOrder([]);setFocus(0)}}><span className="talent-class-label"><TalentClassIcon id={x.id}/>{talentLabel(language,x.name)}</span></button>)}</div><div className="character-actions"><strong>{t('Punkte')} · {total(picks)} / 51</strong></div><div className="forever-planner-body"><div className="inspect-trees forever"><div className="inspect-row">{c.trees.map(tree=>{const talents=c.talents.filter(n=>n.tree===tree.index);return <Branch key={`${c.id}-${tree.index}`} retail={false} language={language} region={region} panel={{name:tree.name,icon:tree.texture,total:talents.reduce((sum,n)=>sum+rank(n),0),cols:4,rows:7,items:talents.map(n=>({id:n.id,spellId:n.spellId,name:n.name,texture:n.texture,x:n.column-1,y:n.row-1,rank:rank(n),max:n.maxRank,rankTexts:n.ranks,text:n.ranks[Math.max(0,rank(n)-1)]||'',parents:c.arrows.filter(a=>a.to===n.id).map(a=>a.from)}))}} onSelect={setFocus} canAdd={id=>{const n=talents.find(n=>n.id===id);return !!n&&canChange(n,1)}} onChange={(id,delta)=>{const n=talents.find(n=>n.id===id);if(n)change(n,delta)}}/>})}</div></div>{selected&&<section className="glass forever-planner-detail"><h3>{localized?.name||selected.name} · {rank(selected)}/{selected.maxRank}</h3><p>{rankDescription(selected.ranks,rank(selected),localized?.description)}</p><div className="character-actions"><button disabled={!canChange(selected,-1)} onClick={()=>change(selected,-1)}>−</button><button disabled={!canChange(selected,1)} onClick={()=>change(selected,1)}>+</button></div></section>}</div><TalentOrder language={language} steps={order.flatMap((step,i)=>{const n=c.talents.find(n=>n.id===step.id);return n?[{level:10+i,effect:{id:n.id,name:n.name,description:n.ranks[step.rank-1]||'',icon:n.texture,spellId:n.spellId,rank:step.rank,max:n.maxRank,rankTexts:n.ranks,region}}]:[]})}/><p>{t("Kein verifiziertes Ingame-Importformat für Forever verfügbar.")}</p><small>{uiText("Zephras · CC BY 4.0 · WoW Forever 1.60.1.71346")}</small></div>
}
