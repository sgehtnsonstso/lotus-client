import { BoundedCache } from "./boundedCache";
import {GuildReports} from './GuildReports';

import {bestDungeonRuns, Checklist} from "./RoadmapTools";
import {fadeTabOut,fadeTabIn} from "./tabMotion";
import {RosterCollapse} from "./RosterCollapse";
import {useItemData,ItemTooltip,itemQualityColor,resolvedQuality,resolveItem,weaponLines} from './ItemDataResolver';
import {PageGrid} from "./PageGrid";
import {StudioPlayer} from "./StudioPlayer";
import { MythicRunDetail } from "./MythicRunDetail";
import { LogsDashboard } from "./LogsDashboard";
import {SearchClear,SearchGlyph} from './SearchClear';
import { specName, displaySpec } from "./characterSpec";
import { normalizeFaction, profileFaction } from "./faction";
import { openWowheadItem, openWowheadCurrency } from "./ItemPage";
import { createPortal } from "react-dom";
import { characterKey, readRoster, readRemoved, syncRoster } from "./characterRoster";
import {uiText} from "./i18n";

import { Armory, readFavorites, FavoritePortrait, favoriteName } from "./Armory";
import { Search, Package, Coins, Users, Shield, CalendarDays, GitBranch, ChartNoAxesCombined, RefreshCw, Trash2, ExternalLink, ArrowLeft } from "lucide-react";
import { Timer, Trophy, Swords, CheckCircle2, XCircle, Mountain } from "lucide-react";
import { RealmPicker } from "./Market";
import { Dropdown } from "./Dropdown";
import { ForeverPlanner } from "./ForeverPlanner";
import { Talents } from "./Talents";
import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";
import { invoke, invalidateCharacters } from "./apiCache";
import { translate } from "./i18n";
export function saved<T>(key: string, initial: T) {
  const [, set] = useState(0);
  let value: T = initial;
  try {
    value = JSON.parse(localStorage.getItem(key) ?? "null") ?? initial;
  } catch {}
  return [
    value,
    (next: T) => {
      localStorage.setItem(key, JSON.stringify(next));
      set((x) => x + 1);
    },
  ] as const;
}
type Profile = { id: string; name: string; path: string; version: string };
export const native = (path: string, action: string, value = "") =>
  invoke<any>("studio", { path, action, value });
const tabs: Record<number, string> = {
  4: "Arsenal",
  3: "Charaktere",
  5: "Event-Kalender",
  6: "Talentrechner",
  7: "Mythic+",
  8: "Warcraft Logs",
  9: "Auktionshaus",
};
type StudioSearchState = {region:string; realm:string; player:string; data:any};
const studioSearchMemory = new Map<string, StudioSearchState>();
export function Studio({
  p,
  profiles,
  language,
  refresh,
  blocked,
}: {
  p: Profile;
  profiles: Profile[];

  language: string;
  refresh: () => Promise<unknown>;
  blocked: boolean;
}) {
  const t = (k: string) => translate(language, k),
    prefix = "lotus.studio." + p.id + ".";
  const retail = p.version.toLowerCase() === "retail",
    forever = p.version.toLowerCase().includes("forever");
  const [armoryEdition, setArmoryEdition] = useState<"worldsoul" | "forever">(forever ? "forever" : "worldsoul");
  const [logBuild,setLogBuild]=useState(''); const [classicBuild,setClassicBuild]=useState<{id:number;picks:Record<number,number>}>(); const openArmoryBuild=(code:string,classic?:{id:number;picks:Record<number,number>})=>{setClassicBuild(classic);setLogBuild(code);setTalentEdition(classic?'forever':'retail');setReturnTab(null);select(6);};
  const [talentEdition,setTalentEdition]=useState(forever?"forever":"retail");
  const [armoryRevision, setArmoryRevision] = useState(0);
  const [armoryTarget,setArmoryTarget]=useState<{a:string;b:string;region:string}|undefined>();
  const [returnTab,setReturnTab]=useState<number|null>(null);
  const openRunMember=(a:string,b:string,region:string)=>{setReturnTab(tab);setArmoryTarget({a,b,region});setArmoryEdition("worldsoul");setArmoryRevision(v=>v+1);select(4);};
  const [logsView,setLogsView]=useState<"character"|"guild">("character");
  const [visibleTab, select] = useState(3),
    [busy, wait] = useState(false),
    [status, msg] = useState("");
  const tab = visibleTab===4 && returnTab!==null ? returnTab : visibleTab;
  const [companionRefreshing,setCompanionRefreshing]=useState(false);
  const [companionInstalled, setCompanionInstalled] = useState<boolean|null>(null);
  const [companionError,setCompanionError]=useState(false);
  const [installing,setInstalling]=useState(false);
  const companionDialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{setCompanionInstalled(null);setCompanionError(false);},[p.path]);
  useEffect(()=>{const d=companionDialog.current;if(!d)return;if(companionInstalled===false&&!d.open)d.showModal();else if(companionInstalled!==false&&d.open)d.close();},[companionInstalled]);
  async function installCompanion(){
    if(installing)return;setInstalling(true);setCompanionError(false);
    try{await call("companion");if(await call("companion_status")!==true)throw new Error("install");setCompanionInstalled(true);void reload().catch(console.warn);void refresh().catch(console.warn);}catch(e){console.error(e);setCompanionError(true);}finally{setInstalling(false);}
  }
  const rosterKey = prefix + "characterRoster." + p.path;
  const [rosterState, roster] = useState<{key:string; rows:string[][]}>(()=>({key:rosterKey,rows:readRoster(rosterKey)}));
  const sources = profiles.filter(q=>q.version.toLowerCase()==="retail"||q.version.toLowerCase().includes("forever"));
  const [editionFilter,setEditionFilter]=saved("lotus.companion.editionFilter","all");
  const [order,setOrder]=saved<string[]>("lotus.companion.globalOrder",[]);
  const rosterEntries = sources.flatMap(q=>{const key=`lotus.studio.${q.id}.characterRoster.${q.path}`;return (rosterState.key===key?rosterState.rows:readRoster(key)).map(row=>({row,key,q,id:JSON.stringify([key,characterKey(row)])}));});
  const entryMap=new Map(rosterEntries.map(e=>[e.row,e]));
  const rowId=(row:string[])=>entryMap.get(row)?.id||characterKey(row);
  const rowKey=(row:string[])=>entryMap.get(row)?.key||rosterKey;
  const rowForever=(row:string[])=>entryMap.get(row)?.q.version.toLowerCase().includes("forever")??forever;
  const rowRegion=(row:string[])=>{try{return JSON.parse(localStorage.getItem(`lotus.studio.${entryMap.get(row)?.q.id||p.id}.region`)||'"eu"')}catch{return "eu"}};
  const rowIcon=(row:string[])=>rowKey(row)+".icons."+rowRegion(row)+":"+characterKey(row);
  const chars=rosterEntries.sort((a,b)=>(order.indexOf(a.id)<0?Infinity:order.indexOf(a.id))-(order.indexOf(b.id)<0?Infinity:order.indexOf(b.id))).map(e=>e.row);
  const [selectedCharacter, selectCharacter] = saved<string>("lotus.companion.selected", "");
  const [resolvedNames, setResolvedNames] = saved<Record<string,string>>("lotus.companion.fullNames", {});
  const [, refreshIcons] = useState(0);
  const [baseRegion, setBaseRegion] = saved(prefix + "region", "eu");
  const [, refreshSearch] = useState(0);
  const searchKey = `${p.path}:${tab}`;
  const remembered = tab === 7 || tab === 8;
  const [otherSearch, setOtherSearch] = useState<StudioSearchState>({region:baseRegion,realm:"",player:"",data:null});
  const currentSearch = remembered ? (studioSearchMemory.get(searchKey) ?? {region:baseRegion,realm:"",player:"",data:null}) : otherSearch;
  const {realm,player,data} = currentSearch;
  const region = remembered ? currentSearch.region : baseRegion;
  function updateSearch(patch:Partial<StudioSearchState>) {
    if (remembered) {
      studioSearchMemory.set(searchKey,{...(studioSearchMemory.get(searchKey) ?? currentSearch),...patch});
      refreshSearch(v=>v+1);
    } else setOtherSearch(v=>({...v,...patch}));
  }
  const R = (v:string) => {if(remembered) updateSearch({region:v});else setBaseRegion(v);};
  const A = (v:string) => updateSearch({realm:v});
  const B = (v:string) => updateSearch({player:v});
  const result = (v:any) => updateSearch({data:v});
  const [factionFilter,setFactionFilter]=useState("all");
  function rosterFaction(row:string[]) {
    try { const saved=JSON.parse(localStorage.getItem(rowIcon(row))||"{}"); return normalizeFaction(row[11]) || normalizeFaction(saved.faction) || profileFaction({race:String(saved.race||"").match(/race_([a-z]+)_/)?.[1]}) || profileFaction({race:readFavorites().find(f=>f.region===region && f.a.toLowerCase()===row[1].trim().split(/\s+/)[0].toLowerCase())?.race}); } catch { return normalizeFaction(row[11]); }
  }
  function rosterSpec(row:string[]) { try { return displaySpec(JSON.parse(localStorage.getItem(rowIcon(row))||"{}").spec,language); } catch { return ""; } }
  function rosterRealm(row:string[]) {
    let cached:any={}; try {cached=JSON.parse(localStorage.getItem(rowIcon(row))||"{}");}catch{}
    return cached.realmName || row[2] || row[9] || "";
  }
  const filteredChars=chars.filter(x=>(editionFilter==="all"||(rowForever(x)?"forever":"retail")===editionFilter)&&(factionFilter==="all" || rosterFaction(x).toLowerCase()===factionFilter));
  const activeCharacter=filteredChars.find(x=>rowId(x)===selectedCharacter)||filteredChars[0];
  const [dragged,setDragged]=useState<string|null>(null);
  const [dropTarget,setDropTarget]=useState<string|null>(null);
  const dragSource=useRef<string|null>(null);
  const dragPreview=useRef<HTMLElement|null>(null);
  useEffect(()=>()=>{dragPreview.current?.remove();},[]);
  function clearDrag(){dragPreview.current?.remove();dragPreview.current=null;dragSource.current=null;setDragged(null);setDropTarget(null);}
  useEffect(()=>{clearDrag();},[rosterKey,factionFilter,editionFilter]);
  const pointerStart=useRef<{x:number;y:number;id:number}|null>(null);
  const suppressClick=useRef(false);
  function startRosterDrag(e:PointerEvent<HTMLButtonElement>,key:string){
    suppressClick.current=false;
    if(e.button!==0||filteredChars.length<2)return;
    dragSource.current=key;pointerStart.current={x:e.clientX,y:e.clientY,id:e.pointerId};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function moveRosterDrag(e:PointerEvent<HTMLButtonElement>){
    const start=pointerStart.current;if(!start||start.id!==e.pointerId||!dragSource.current)return;
    if(!suppressClick.current&&Math.hypot(e.clientX-start.x,e.clientY-start.y)<6)return;
    if(!dragPreview.current){
      const card=e.currentTarget.closest<HTMLElement>(".character-roster-card");
      const host=card?.closest<HTMLElement>(".studio");
      if(card&&host){const rect=card.getBoundingClientRect();const ghost=card.cloneNode(true) as HTMLElement;ghost.classList.remove("roster-dragging","roster-drop-target");ghost.classList.add("roster-pointer-preview");ghost.removeAttribute("data-roster-key");ghost.setAttribute("aria-hidden","true");ghost.setAttribute("inert","");ghost.style.width=`${rect.width}px`;ghost.style.height=`${rect.height}px`;host.appendChild(ghost);dragPreview.current=ghost;}
    }
    if(dragPreview.current){dragPreview.current.style.left=`${e.clientX+12}px`;dragPreview.current.style.top=`${e.clientY+12}px`;}
    suppressClick.current=true;setDragged(dragSource.current);
    setDropTarget(document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('[data-roster-key]')?.dataset.rosterKey||null);
  }
  function finishRosterDrag(e:PointerEvent<HTMLButtonElement>){
    const target=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('[data-roster-key]')?.dataset.rosterKey;
    if(suppressClick.current&&dragSource.current&&target){
      const visible=filteredChars.map(rowId), a=visible.indexOf(dragSource.current), b=visible.indexOf(target);
      if(a>=0&&b>=0&&a!==b){visible.splice(b,0,...visible.splice(a,1));const included=new Set(visible);let i=0;setOrder(chars.map(rowId).map(id=>included.has(id)?visible[i++]:id));}

    }
    pointerStart.current=null;clearDrag();
  }
  const request = useRef(0);
  function fullCharacterName(row:string[]) {
    const name=row[1].trim();
    if (!rowForever(row) || /\s/.test(name)) return name;
    const cached=resolvedNames[rowId(row)];
    if(cached) return cached;
    const matches=readFavorites().filter(f=>f.edition==="forever"&&f.region===region&&f.a.toLowerCase()===name.toLowerCase());
    const surname=localStorage.getItem(`lotus.character.surname.${region}.${name.toLowerCase()}`)||(matches.length===1?matches[0].b:"");
    return surname ? `${name} ${surname}` : name;
  }
  const [pendingRemoval,setPendingRemoval] = useState<string[] | null>(null);
  const removalDialog = useRef<HTMLDialogElement>(null);
  useEffect(()=>{const d=removalDialog.current;if(pendingRemoval && d && !d.open)d.showModal();else if(!pendingRemoval && d?.open)d.close();},[pendingRemoval]);
  useEffect(()=>setPendingRemoval(null),[rosterKey]);
  function removeCharacter(row:string[]) { setPendingRemoval(row); }
  function confirmRemoval(row:string[]) {
    setPendingRemoval(null);
    const key=characterKey(row);
    const sourceKey=rowKey(row);
    const removed=readRemoved(sourceKey);
    removed[key]=Number(row[8]);
    localStorage.setItem(sourceKey+".removed",JSON.stringify(removed));
    const rows=readRoster(sourceKey).filter(x=>characterKey(x)!==key);
    localStorage.setItem(sourceKey,JSON.stringify(rows));
    roster({key:sourceKey,rows});
    if(activeCharacter===row) selectCharacter("");
  }


  useEffect(()=>{
    let live=true;
    if(!forever&&!retail)return;
    (async()=>{for(const row of chars){if(!live)return;const forever=rowForever(row), region=rowRegion(row);if(rosterFaction(row)&&rosterRealm(row)&&rosterSpec(row))continue;
      const first=row[1].trim().split(/\s+/)[0];
      const matches=readFavorites().filter(f=>f.edition==="forever"&&f.region===region&&f.a.toLowerCase()===first.toLowerCase());
      const surname=row[1].trim().split(/\s+/)[1]||localStorage.getItem(`lotus.character.surname.${region}.${first.toLowerCase()}`)||(matches.length===1?matches[0].b:"");
      const a=forever?first:(row[9]||row[2]).toLowerCase().replace(/ /g,"-"), b=forever?surname:row[1]; if(!a||!b)continue;
      try{const path=`/v1/${forever?"forever":"retail"}/${region}/character/${encodeURIComponent(a)}/${encodeURIComponent(b)}`;const r=await invoke<any>("armory_request",{path});if(!live)return;const faction=r.status===200?profileFaction(r.data||{}):"";const realmLabel=(v:any):string=>typeof v==="string"?v:typeof v?.name==="string"?v.name:""; const realmName=r.status===200?(realmLabel(r.data?.realm)||realmLabel(r.data?.ruleset)):"";const spec=r.status===200?specName(r.data):"";if(faction||realmName||spec){const key=rowIcon(row);let old={};try{old=JSON.parse(localStorage.getItem(key)||"{}")}catch{}localStorage.setItem(key,JSON.stringify({...old,...(faction?{faction}:{}),...(realmName?{realmName}:{}),...(spec?{spec}:{})}));refreshIcons(v=>v+1);}}catch{}
    }})();return()=>{live=false};
  },[rosterKey,region,forever,retail,JSON.stringify(chars)]);
  const call = (action: string, value = "") => native(p.path, action, value);
  async function run(fn: () => Promise<unknown>) {
    if (busy) return;
    wait(true);
    msg("");

    try {
      await fn();
      msg("✓");
    } catch (e) {
      console.error(e);
      msg(
        t(String(e) === "running" ? "WoW schließen" : "Fehler") +
          " · " +
          t(tabs[tab]) + " · " + String(e),
      );
    } finally {
      wait(false);
    }
  }
  async function reload() {
    const ticket = ++request.current;
    const [local, installed] = await Promise.allSettled([Promise.all(sources.map(q=>syncRoster(q.id,q.path))), call("companion_status")]);
    if (ticket !== request.current) return;
    if (installed.status === "fulfilled") setCompanionInstalled(installed.value);
    if (local.status === "fulfilled") {
      roster({key:rosterKey,rows:readRoster(rosterKey)});
    }
    else throw local.reason;
  }
  useEffect(() => {
    void reload().catch(() => msg(t("Fehler")));
    const update=(e:Event)=>{const key=(e as CustomEvent).detail; if(typeof key==="string")roster({key,rows:readRoster(key)});};
    window.addEventListener("lotus-roster-sync",update);
    return () => { request.current++; window.removeEventListener("lotus-roster-sync",update); };
  }, [rosterKey]);
  function choose(a: string, b: string) {
    A(a);
    B(b);
    result(null);
  }
  function go(i: number) {
    setReturnTab(null);
    select(i);
    msg("");

    if (i === 9 || tab === 9) choose("", "");
  }
  const areas = (
    <Dropdown
      value={region}
      aria-label={uiText("Region")}
      onChange={(e) => {
        R(e.target.value);
        choose("", "");
      }}
    >
      {["eu", "us", "kr", "tw"].map((r) => (
        <option key={r} value={r}>
          {r.toUpperCase()}
        </option>
      ))}
    </Dropdown>
  );
  const picker = (
    <RealmPicker
      language={language}
      region={region}
      realm={realm}
      change={(v) => choose(v, player)}
    />
  );
  async function search(target={region,realm,player}) {
    const kind = tab === 7 ? "keys" : tab === 8 ? "logs" : "auction-realm";
    const args = [target.realm, target.player]
      .map((x) => encodeURIComponent(x.trim()))
      .join("/");
    const r = await invoke<any>("armory_request", {
      path: "/v1/studio/" + target.region + "/" + kind + "/" + args + (tab === 7 ? "/lang/" + language : ""),
    });
    if (r.status !== 200 || !r.data) throw new Error(`HTTP ${r.status} · ${r.data?.error || "API"}`);
    result(r.data);
  }
  const previousLanguage = useRef(language);
  useEffect(() => {
    if (previousLanguage.current === language) return;
    previousLanguage.current = language;
    if (tab === 7 && data && realm && player.trim()) {
      result(null);
      void run(()=>search());
    }
  }, [language]);
  const rows: any[] = tab === 7 ? data?.runs : data;
  const logsSwitch = <div className="studio-toolbar studio-logs-switch"><button type="button" aria-pressed={logsView==="character"} onClick={()=>setLogsView("character")}><Users size={16}/>{t("Charaktere")}</button><button type="button" aria-pressed={logsView==="guild"} onClick={()=>setLogsView("guild")}><Shield size={16}/>{t("Gilde")}</button></div>;
  return (
    <section className={`studio${tab === 9 ? " studio-auction" : tab === 5 ? " studio-calendar-active" : ""}`}>
      <dialog ref={removalDialog} className="lotus-confirm-dialog" aria-labelledby="lotus-remove-title" onCancel={()=>setPendingRemoval(null)}>
        <div className="lotus-confirm-head"><h2 id="lotus-remove-title">{t("Charakter aus der App entfernen?")}</h2></div>
        {pendingRemoval && <p>{fullCharacterName(pendingRemoval)}</p>}
        <div className="lotus-confirm-actions"><button type="button" autoFocus onClick={()=>setPendingRemoval(null)}>{t("Abbrechen")}</button><button type="button" className="danger" onClick={()=>pendingRemoval && confirmRemoval(pendingRemoval)}>{t("Löschen")}</button></div>
      </dialog>
      <dialog ref={companionDialog} className="lotus-confirm-dialog companion-onboarding" aria-labelledby="companion-title" onCancel={e=>e.preventDefault()}>
        <div className="lotus-confirm-head"><h2 id="companion-title">{t("Lotus Companion einrichten")}</h2></div>
        <p>{t("Das leichtgewichtige Addon arbeitet still im Hintergrund und verbindet WoW mit Lotus Studio.")}</p>
        <p>{t("Lotus Companion erfasst Charakterdaten im Spiel, damit Lotus Inventar, Bank, Währungen und weitere Daten anzeigen kann.")}</p>
        <p>{t("Das Addon erfasst keine persönlichen Kontaktdaten oder Zugangsdaten. Spieldaten werden lokal gespeichert.")}</p>
        <p>{t("Nach dem Ausloggen neu einlesen.")}</p>
        {(blocked||companionError)&&<p role="alert">{t("WoW schließen")}{companionError&&<> · {t("Fehler")}</>}</p>}
        <div className="lotus-confirm-actions"><button type="button" disabled={installing} onClick={()=>void installCompanion()}>{installing?"…":t("Installieren")}</button></div>
      </dialog>
      <header className="studio-page-heading">
        <h1>{uiText("Lotus Studio")}</h1>
      </header>
      <nav className="studio-navigation news-style-addon-toolbar" aria-label={uiText("Lotus Studio")}>
        {[3,4,6,5,7,8]
          .map((i) => (
            <button
              key={i}
              className={i===6||i===7?"studio-nav-group-start":undefined}
              disabled={busy}
              aria-pressed={i === visibleTab}
              onClick={async e => {if(i===visibleTab)return;const nav=e.currentTarget.closest(".studio");if(!nav||nav.hasAttribute("data-tab-moving"))return;nav.setAttribute("data-tab-moving","");try{await fadeTabOut(Array.from(nav.querySelectorAll(":scope > .studio-panel,:scope > .studio-armory")));go(i);requestAnimationFrame(()=>fadeTabIn(Array.from(nav.querySelectorAll(":scope > .studio-panel,:scope > .studio-armory"))));}finally{nav.removeAttribute("data-tab-moving");}}}
            >
              {(() => { const Icon = ({3:Users,4:Shield,5:CalendarDays,6:GitBranch,7:Swords,8:ChartNoAxesCombined} as Record<number,typeof Users>)[i]; return <Icon size={17} aria-hidden="true"/>; })()}
              {t(tabs[i])}
            </button>
          ))}
        <button type="button" className="studio-companion-reload" disabled={busy} onClick={()=>void run(async()=>{setCompanionRefreshing(true);try{await reload();}finally{setCompanionRefreshing(false);}})} title={t("Spieldaten nach dem Ausloggen oder /reload neu einlesen.")} aria-busy={companionRefreshing}><RefreshCw size={17} className={companionRefreshing?"companion-refresh-spin":undefined}/>{t("Spieldaten neu einlesen")}</button>
      </nav>
      {<div className="studio-armory" hidden={visibleTab!==4} style={visibleTab!==4?{display:"none"}:undefined}><Armory searchControls={<>{/* controls */}{returnTab!==null&&<button type="button" onClick={()=>{select(returnTab);setReturnTab(null);setArmoryTarget(undefined);}}><ArrowLeft size={17}/>{t("Zurück")}</button>}<button type="button" onClick={()=>{invalidateCharacters();setArmoryRevision(v=>v+1)}} title={t("Neu laden")} aria-label={t("Neu laden")}><RefreshCw size={17}/></button>{(["worldsoul","forever"] as const).map(v=><button type="button" key={v} aria-pressed={armoryEdition===v} onClick={()=>setArmoryEdition(v)}>{v==="worldsoul"?"Retail":"Forever"}</button>)}</>} onBuild={openArmoryBuild} key={`${armoryEdition}:${armoryTarget?.a??""}:${armoryTarget?.b??""}:${armoryTarget?.region??""}`} initialCharacter={armoryEdition==="worldsoul"?armoryTarget:undefined} edition={armoryEdition} language={language} revision={armoryRevision}/></div>}
      {(visibleTab!==4||returnTab!==null)&&<fieldset disabled={busy} className="studio-panel" style={visibleTab===4?{display:"none"}:undefined}>
        <div className="studio-section-status" role="status">{busy ? "…" : status === "✓" ? "" : status}</div>
        {tab === 3 && (
          <>
            {!activeCharacter && <div className="character-roster" role="group" aria-label={t("Eigene Charaktere")}>
              <div className="character-roster-heading"><b>{t("Eigene Charaktere")}</b><small className="character-roster-count">{filteredChars.length.toLocaleString(language)}</small></div>
              <RosterCollapse storageKey="lotus.companion.roster" label={t("Eigene Charaktere")}>
              <div className="roster-filter-bar"><div className="roster-faction-filter">{[["all","Alle"],["retail","Retail"],["forever","Forever"]].map(([value,label])=><button type="button" key={value} aria-pressed={editionFilter===value} onClick={()=>setEditionFilter(value)}>{t(label)}</button>)}</div><div className="roster-faction-filter" role="group" aria-label={t("Fraktion")}>{[["all","Alle"],["alliance","Allianz"],["horde","Horde"]].map(([value,label])=><button type="button" key={value} aria-pressed={factionFilter===value} onClick={()=>setFactionFilter(value)}>{t(label)}</button>)}</div></div><div className="character-roster-list">{filteredChars.map(x=><div className={`character-roster-card ${dragged===rowId(x)?"roster-dragging":""} ${dropTarget===rowId(x)&&dragged!==rowId(x)?"roster-drop-target":""}`} key={rowId(x)} data-roster-key={rowId(x)}><button type="button" className={filteredChars.length>1?"roster-sortable":""} onPointerDown={e=>startRosterDrag(e,rowId(x))} onPointerMove={moveRosterDrag} onPointerUp={finishRosterDrag} onPointerCancel={()=>{pointerStart.current=null;clearDrag();}} onLostPointerCapture={()=>{pointerStart.current=null;clearDrag();}} aria-pressed={activeCharacter===x} onClick={e=>{if(e.detail!==0&&suppressClick.current){suppressClick.current=false;return;}selectCharacter(rowId(x));}}><span className="character-roster-icon"><RosterPortrait storageKey={rowIcon(x)}/></span><span className="character-roster-info"><b>{fullCharacterName(x)}</b><small>{[x[3],rosterSpec(x),x[4],rosterRealm(x),rowForever(x)?"Forever":"Retail",rowRegion(x).toUpperCase()].filter(Boolean).join(" · ")}</small></span>{activeCharacter===x && <CheckCircle2 className="character-roster-check" size={16} aria-hidden="true"/>}</button><button type="button" className="character-remove" title={t("Löschen")} aria-label={`${t("Löschen")}: ${fullCharacterName(x)}`} onClick={()=>removeCharacter(x)}><Trash2 size={16}/></button></div>)}
              {!filteredChars.length && <div className="roster-empty-state" role="status"><span>{t(chars.length ? "Keine Treffer gefunden." : "Noch keine gespeicherten Charaktere.")}</span>{!chars.length && <small>{t("Melde dich mit deinem Charakter in WoW an, logge dich aus und klicke im Studio auf Spieldaten neu einlesen. Der Lotus Companion speichert deine Charaktere automatisch.")}</small>}</div>}</div>
              </RosterCollapse>
            </div>}
            {activeCharacter && <CharacterDashboard onBuild={openArmoryBuild} rosterPanel={<div className="character-roster" role="group" aria-label={t("Eigene Charaktere")}>
              <div className="character-roster-heading"><b>{t("Eigene Charaktere")}</b><small className="character-roster-count">{filteredChars.length.toLocaleString(language)}</small></div>
              <RosterCollapse storageKey="lotus.companion.roster" label={t("Eigene Charaktere")}>
              <div className="roster-filter-bar"><div className="roster-faction-filter">{[["all","Alle"],["retail","Retail"],["forever","Forever"]].map(([value,label])=><button type="button" key={value} aria-pressed={editionFilter===value} onClick={()=>setEditionFilter(value)}>{t(label)}</button>)}</div><div className="roster-faction-filter" role="group" aria-label={t("Fraktion")}>{[["all","Alle"],["alliance","Allianz"],["horde","Horde"]].map(([value,label])=><button type="button" key={value} aria-pressed={factionFilter===value} onClick={()=>setFactionFilter(value)}>{t(label)}</button>)}</div></div><div className="character-roster-list">{filteredChars.map(x=><div className={`character-roster-card ${dragged===rowId(x)?"roster-dragging":""} ${dropTarget===rowId(x)&&dragged!==rowId(x)?"roster-drop-target":""}`} key={rowId(x)} data-roster-key={rowId(x)}><button type="button" className={filteredChars.length>1?"roster-sortable":""} onPointerDown={e=>startRosterDrag(e,rowId(x))} onPointerMove={moveRosterDrag} onPointerUp={finishRosterDrag} onPointerCancel={()=>{pointerStart.current=null;clearDrag();}} onLostPointerCapture={()=>{pointerStart.current=null;clearDrag();}} aria-pressed={activeCharacter===x} onClick={e=>{if(e.detail!==0&&suppressClick.current){suppressClick.current=false;return;}selectCharacter(rowId(x));}}><span className="character-roster-icon"><RosterPortrait storageKey={rowIcon(x)}/></span><span className="character-roster-info"><b>{fullCharacterName(x)}</b><small>{[x[3],rosterSpec(x),x[4],rosterRealm(x),rowForever(x)?"Forever":"Retail",rowRegion(x).toUpperCase()].filter(Boolean).join(" · ")}</small></span>{activeCharacter===x && <CheckCircle2 className="character-roster-check" size={16} aria-hidden="true"/>}</button><button type="button" className="character-remove" title={t("Löschen")} aria-label={`${t("Löschen")}: ${fullCharacterName(x)}`} onClick={()=>removeCharacter(x)}><Trash2 size={16}/></button></div>)}
              {!filteredChars.length && <div className="roster-empty-state" role="status"><span>{t(chars.length ? "Keine Treffer gefunden." : "Noch keine gespeicherten Charaktere.")}</span>{!chars.length && <small>{t("Melde dich mit deinem Charakter in WoW an, logge dich aus und klicke im Studio auf Spieldaten neu einlesen. Der Lotus Companion speichert deine Charaktere automatisch.")}</small>}</div>}</div>
              </RosterCollapse>
            </div>} key={rowId(activeCharacter)} x={activeCharacter} language={language} edition={rowForever(activeCharacter)?"forever":"worldsoul"} region={rowRegion(activeCharacter)} onRosterIcon={icon=>{const key=rowIcon(activeCharacter); let old={}; try{old=JSON.parse(localStorage.getItem(key)||"{}")}catch{}; localStorage.setItem(key,JSON.stringify({...old,...icon})); refreshIcons(v=>v+1);}} onResolvedName={name=>{const key=rowId(activeCharacter); if(resolvedNames[key]!==name) setResolvedNames({...resolvedNames,[key]:name});}} />} 
          </>
        )}
        {tab === 5 && <Checklist language={language} storageKey={prefix+"checklist"} onRefresh={reload} calendarRows={chars.flatMap(c=>{try{return (JSON.parse(c[10]||"{}").calendar?.rows||[]).map((r:string[])=>[c[1],...r])}catch{return []}})}/>}
        {tab === 6 && (
          <>
            {talentEdition==="retail"?<Talents prefix={prefix} language={language} initialCode={logBuild} editionControl={<span className="talent-edition-switch">{[["retail","Retail"],["forever","Forever"]].map(([v,label])=><button key={v} aria-pressed={talentEdition===v} onClick={()=>setTalentEdition(v)}>{label}</button>)}</span>}/>:<ForeverPlanner initialBuild={classicBuild} prefix={prefix} language={language} region={region} editionControl={<span className="talent-edition-switch">{[["retail","Retail"],["forever","Forever"]].map(([v,label])=><button key={v} aria-pressed={talentEdition===v} onClick={()=>setTalentEdition(v)}>{label}</button>)}</span>}/> }
          </>
        )}
        {tab === 8 && <div hidden={logsView!=="guild"} className="studio-guild-view"><GuildReports key={region} region={region} realm={realm} language={language} standalone regionControl={areas} afterSearch={logsSwitch}/></div>}
        {tab >= 7 && (
          <>
            <div className="studio-search-content" hidden={tab===8&&logsView==="guild"}>
            <div className="market-bar studio-toolbar">
              {areas}
              {tab === 9 && forever ? (
                <Dropdown
                  value={realm}
                  onChange={(e) => choose(e.target.value, "")}
                >
                  <option value="">{t("Alle")}</option>
                  <option value="pve">{uiText("PvE")}</option>
                  <option value="pvp">{uiText("PvP")}</option>
                  <option value="rp">{uiText("RP-PvE")}</option>
                  <option value="rppvp">{uiText("RP-PvP")}</option>
                </Dropdown>
              ) : (
                tab === 9 && !retail ? null : picker
              )}
              {tab !== 9 && (
                <>
                  <strong>{uiText("Retail")}</strong>
                  <div className="search-pill studio-player-search"><SearchGlyph/><input
                    aria-label={t("Charaktere")}
                    value={player}
                    placeholder={t("Charaktere")}
                    onChange={(e) => choose(realm, e.target.value)}
                   onKeyDown={e=>{
                     if(e.key==='Escape'&&player){e.preventDefault();e.stopPropagation();choose(realm, "");}
                     else if(e.key==='Enter'&&!e.nativeEvent.isComposing){
                       e.preventDefault();e.stopPropagation();
                       if(!e.repeat&&!busy&&realm&&player.trim()) void run(()=>search());
                     }
                   }}/><SearchClear value={player} clear={()=>choose(realm, "")}/></div>
                </>
              )}
              {tab !== 9 && (
                <button
                  disabled={!realm || !player.trim()}
                  onClick={() => run(()=>search())}
                >
                  {t("Suchen")}
                </button>
              )}
            </div>
            {tab===8&&logsSwitch}
            {(tab===7||tab===8)&&readFavorites().some(f=>f.edition==="worldsoul")&&<div className="character-roster armory-favorites"><div className="character-roster-list">{readFavorites().filter(f=>f.edition==="worldsoul").map(f=><div className="character-roster-card" key={JSON.stringify([f.region,f.a,f.b])}><button type="button" aria-pressed={region===f.region&&realm===f.a&&player.toLowerCase()===f.b.toLowerCase()} onClick={()=>{updateSearch({region:f.region,realm:f.a,player:f.b,data:null});void run(()=>search({region:f.region,realm:f.a,player:f.b}));}}><span className="character-roster-icon"><FavoritePortrait favorite={f}/></span><span className="character-roster-info"><b>{favoriteName(f)}</b><small>{[f.className,displaySpec(f.spec,language),f.level,f.realmName||f.a,f.region.toUpperCase()].filter(Boolean).join(" · ")}</small></span></button></div>)}</div></div>}
            {tab === 7 && data && <MythicResults key={`${region}/${realm}/${player}`} data={data} language={language} region={region} realm={realm} player={player} openMember={openRunMember} active={visibleTab===7} />}

            {data && tab === 8 && <LogsDashboard key={`${region}:${realm}:${player}`} rows={Array.isArray(rows)?rows:[]} language={language} region={region} realm={realm} player={player} onOpen={openRunMember} onBuild={code=>{setLogBuild(code);setTalentEdition("retail");select(6)}}/>}
            {data && tab !== 7 && tab !== 8 && <>{rows?.map((x,i)=><article key={i}>{x.quantity} × · {x.gold} {uiText("g")}</article>)}</>}

            </div>
          </>
        )}
      </fieldset>}
    </section>
  );
}

function MythicResults({data, language,region,realm,player,openMember,active}: {active:boolean;data:any; language:string;region:string;realm:string;player:string;openMember:(realm:string,player:string,region:string)=>void}) {
  const [selectedRun,setSelectedRun]=useState<any>(null); const [history,setHistory]=useState(false); const [past,setPast]=useState<any>(null); const [failed,setFailed]=useState(false); const [loading,setLoading]=useState(false); const requestId=useRef(0);
  const pastIds: number[] = Array.isArray(data.seasons) && Number.isInteger(data.current) ? [...new Set<number>(data.seasons.filter((id:unknown)=>typeof id === "number" && Number.isInteger(id) && id < data.current))] : [];
  const words:Record<string,string[]>={de:["Vergangene Saisons","Saison","Anfrage fehlgeschlagen"],en:["Past seasons","Season","Request failed"],fr:["Saisons précédentes","Saison","Échec de la requête"],es:["Temporadas anteriores","Temporada","Error de solicitud"],it:["Stagioni precedenti","Stagione","Richiesta fallita"],pt:["Temporadas anteriores","Temporada","Falha na solicitação"],pl:["Poprzednie sezony","Sezon","Błąd żądania"],ru:["Прошлые сезоны","Сезон","Ошибка запроса"]}; const w=words[language]||words.en;
  useEffect(()=>{requestId.current++;setSelectedRun(null);setPast(null);setHistory(false);setFailed(false);setLoading(false);return ()=>{requestId.current++;}},[data]);
  async function loadSeason(id:number){const ticket=++requestId.current;setFailed(false);setLoading(true);try{const r=await invoke<any>("armory_request",{path:`/v1/studio/${region}/keys/${encodeURIComponent(realm.trim())}/${encodeURIComponent(player.trim())}/${id}/lang/${language}`});if(r.status!==200 || !r.data || r.data.selected!==id)throw Error();if(ticket===requestId.current)setPast(r.data);}catch{if(ticket===requestId.current)setFailed(true);}finally{if(ticket===requestId.current)setLoading(false);}}
  const shown=history&&past?past:data;
  const t = (k:string) => translate(language,k);
  const runs: any[] = bestDungeonRuns(shown.runs);
  const fmt = new Intl.NumberFormat(language,{maximumFractionDigits:1});
  const locale = ({de:"de_DE",en:region === "us" ? "en_US" : "en_GB",fr:"fr_FR",es:"es_ES",it:"it_IT",pt:"pt_BR",pl:"en_GB",ru:"ru_RU"} as Record<string,string>)[language] || "en_GB";
  const dungeonName = (name:any) => typeof name === "string" ? name : name?.[locale] ?? name?.en_GB ?? name?.en_US ?? "—";
  const duration = (ms:unknown) => { if(typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) return '—'; const sec=Math.floor(ms/1000); return `${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`; };
  return <section className="mythic-results"><StudioPlayer region={region} realm={realm} player={player} language={language} onOpen={openMember}/><div className="mythic-season-controls">{pastIds.length>0&&<button type="button" className="manage-pill" aria-pressed={history} onClick={()=>{requestId.current++;setHistory(!history);setPast(null);setFailed(false);setLoading(false)}}>{w[0]}</button>}{history&&pastIds.map((id:number)=><button className="manage-pill" type="button" key={id} disabled={loading} aria-pressed={past?.selected===id} onClick={()=>void loadSeason(id)}>{w[1]} {id}</button>)}{loading&&<span role="status">…</span>}{failed&&<span role="alert">{w[2]}</span>}</div><div className="mythic-summary"><div><Trophy size={21}/><span>{t("Mythic+-Wertung")}<strong>{typeof shown.score === 'number' ? fmt.format(shown.score) : '—'}</strong></span></div><div><Swords size={21}/><span>{t("Dungeon-Bestläufe")}<strong>{runs.length}</strong></span></div></div> {!runs.length && <p>{t("Keine Treffer")}</p>}<div className="mythic-grid">{runs.map((x,i) => <button type="button" className="mythic-run mythic-run-click" key={i} onClick={()=>setSelectedRun(x)}><div className="mythic-icon"><Mountain size={22}/>{x.icon && <img src={x.icon} alt="" onError={e=>{e.currentTarget.style.display="none"}}/>}</div><div className="mythic-name"><b>{dungeonName(x.dungeon?.name)}</b><span><Timer size={14}/>{duration(x.duration)}{typeof x.is_completed_within_time === 'boolean' && <span title={t(x.is_completed_within_time ? "In Zeit" : "Außerhalb der Zeit")} className={x.is_completed_within_time ? 'mythic-timed' : 'mythic-overtime'}>{x.is_completed_within_time ? <CheckCircle2 size={15}/> : <XCircle size={15}/>}</span>}</span></div><strong className="mythic-level">+{x.keystone_level ?? '—'}</strong></button>)}</div>{active&&selectedRun&&<MythicRunDetail run={selectedRun} language={language} region={region} realm={realm} player={player} name={dungeonName} duration={duration} openMember={openMember} close={()=>setSelectedRun(null)}/>}</section>;
}

function RosterPortrait({storageKey}:{storageKey:string}) {
 let icon:{avatar?:string;race?:string}={}; try{icon=JSON.parse(localStorage.getItem(storageKey)||"{}")}catch{}
 const urls=[icon.avatar,icon.race].filter((x):x is string=>typeof x==="string" && /^https:\/\//.test(x));
 const [failed,setFailed]=useState<string[]>([]);
 const url=urls.find(x=>!failed.includes(x));
 return url?<img draggable={false} key={url} src={url} alt="" onError={()=>setFailed(v=>[...v,url])}/>:<Users size={18}/>;
}
function CharacterDashboard({x,language,edition,region,onResolvedName,onRosterIcon,rosterPanel,onBuild}:{onBuild?: (code:string,classic?:{id:number;picks:Record<number,number>})=>void;rosterPanel:ReactNode;x:string[];language:string;edition?:"forever"|"worldsoul";region:string;onResolvedName:(name:string)=>void;onRosterIcon:(icon:{avatar?:string;race?:string;faction?:string;realmName?:string;spec?:string})=>void}) {
 const words:Record<string,string[]>={de:["Stufe","Gold","Inventar","Bank","Ruf","Währungen","Noch keine Daten. Bank im Spiel öffnen und /reload ausführen.","Zuletzt erfasst","Keine Einträge"],en:["Level","Gold","Inventory","Bank","Reputation","Currencies","No snapshot yet. Open the bank in game and /reload.","Last captured","No entries"],fr:["Niveau","Or","Inventaire","Banque","Réputation","Monnaies","Aucune donnée. Ouvrez la banque et /reload.","Dernière collecte","Aucune entrée"],es:["Nivel","Oro","Inventario","Banco","Reputación","Monedas","Sin datos. Abre el banco y /reload.","Última captura","Sin entradas"],it:["Livello","Oro","Inventario","Banca","Reputazione","Valute","Nessun dato. Apri la banca e /reload.","Ultima acquisizione","Nessuna voce"],pt:["Nível","Ouro","Inventário","Banco","Reputação","Moedas","Sem dados. Abra o banco e /reload.","Última captura","Sem entradas"],pl:["Poziom","Złoto","Ekwipunek","Bank","Reputacja","Waluty","Brak danych. Otwórz bank i /reload.","Ostatni zapis","Brak wpisów"],ru:["Уровень","Золото","Инвентарь","Банк","Репутация","Валюты","Нет данных. Откройте банк и /reload.","Последнее обновление","Нет записей"]};
 const w=words[language]||words.en; const [section,setSection]=useState(0); const [itemQuery,setItemQuery]=useState(""); const [itemFilter,setItemFilter]=useState("all"); let details:any={};try{details=JSON.parse(x[10]||"{}");}catch{}
 const [first,last] = x[1].trim().split(/\s+/,2); const matches=readFavorites().filter(f=>f.edition===edition&&f.region===region&&f.a.toLowerCase()===first.toLowerCase()); const surname=last||localStorage.getItem(`lotus.character.surname.${region}.${first.toLowerCase()}`)||(matches.length===1?matches[0].b:""); const [armoryFound,setArmoryFound]=useState(false);
 const snap=details[["inventory","bank","reputation","currency"][section]]; const capturedTime=Number(snap?.time)||0; const fmt=(n:string)=>Number(n).toLocaleString(language);
 const filters:Record<string,string[]>={de:["Alle","Handwerkswaren","Verbrauchbar","Ausrüstung","Quest","Unbekannt","Gegenstände suchen…"],en:["All","Trade Goods","Consumable","Equipment","Quest","Unknown","Search items…"],fr:["Tous","Artisanat","Consommable","Équipement","Quête","Inconnu","Rechercher…"],es:["Todos","Objetos comerciables","Consumible","Equipo","Misión","Desconocido","Buscar objetos…"],it:["Tutti","Beni commerciali","Consumabile","Equipaggiamento","Missione","Sconosciuto","Cerca oggetti…"],pt:["Todos","Mercadorias","Consumível","Equipamento","Missão","Desconhecido","Buscar itens…"],pl:["Wszystkie","Towary","Przedmioty użytkowe","Wyposażenie","Zadanie","Nieznane","Szukaj przedmiotów…"],ru:["Все","Хозяйственные товары","Расходуемые","Экипировка","Задание","Неизвестно","Поиск предметов…"]}; const fl=filters[language]||filters.en;
 const scope=`${edition==="forever"?"forever":"retail"}/${region}`;
 const [resolvedClasses,setResolvedClasses]=useState<Record<string,number>>({});
 const [officialClasses,setOfficialClasses]=useState<Record<string,string>>({});
 useEffect(()=>{setOfficialClasses({});setItemFilter("all");},[scope,language]);
 useEffect(()=>{if(section>=2)return;let live=true;void cachedItemRequest(`/v1/studio/${region}/item-classes/${edition==="forever"?"forever":"retail"}/${language}`).then(d=>{if(live&&Array.isArray(d?.item_classes))setOfficialClasses(Object.fromEntries(d.item_classes.map((c:any)=>[String(c.id),typeof c.name==="string"?c.name:c.name?.en_GB||c.name?.en_US||String(c.id)])));});return()=>{live=false};},[section,scope,language]);
 useEffect(()=>{if(section>=2)return;let live=true;const rows=(snap?.rows||[]) as string[][];const ids=[...new Set(rows.filter(r=>!validItemClass(r[6])&&/^\d+$/.test(r[5]||"")).map(r=>r[5]))];void (async()=>{for(let i=0;i<ids.length&&live;i+=4){const results=await Promise.all(ids.slice(i,i+4).map(async id=>{const key=`/v1/studio/${region}/item-detail/${id}/${edition==="forever"?"forever":"retail"}/${language}`;const d=await cachedItemRequest(key);const cls=d?.item_class?.id??d?.preview_item?.item_class?.id;return validItemClass(cls)?[`${scope}/${id}`,Number(cls)] as const:null;}));if(live)setResolvedClasses(old=>({...old,...Object.fromEntries(results.filter((v):v is NonNullable<typeof v>=>v!==null))}));}})();return()=>{live=false};},[section,x[10],scope,language]);
 const classOf=(r:string[])=>validItemClass(r[6])?Number(r[6]):resolvedClasses[`${scope}/${r[5]}`];
 const category=(r:string[])=>String(classOf(r)??"");
 const categoryOptions=Object.entries({...Object.fromEntries((snap?.rows||[]).filter((r:string[])=>validItemClass(r[6])&&r[8]).map((r:string[])=>[String(r[6]),r[8]])),...officialClasses}).filter(([id])=>validItemClass(id)).sort((a,b)=>String(a[1]).localeCompare(String(b[1]),language));
 const filteredRows=(snap?.rows||[]).filter((r:string[])=>section>=2||((itemFilter==="all"||category(r)===itemFilter)&&[r[0],r[8],officialClasses[String(classOf(r))],String(classOf(r)??"")].filter(Boolean).join(" ").toLocaleLowerCase().includes(itemQuery.trim().toLocaleLowerCase())));
 const snapshotPanel=<div className="character-snapshot-panel">{capturedTime>0&&<small className="character-captured">{w[7]}: {new Date(capturedTime*1000).toLocaleString(language)}</small>}{section<2&&<div className="studio-toolbar snapshot-search-toolbar"><div className="search-pill app-search-wrapper"><Search size={16}/><input autoComplete="off" aria-label={fl[6]} placeholder={fl[6]} value={itemQuery} onChange={e=>setItemQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Escape'&&itemQuery){e.preventDefault();e.stopPropagation();setItemQuery('');}}}/><SearchClear value={itemQuery} clear={()=>setItemQuery("")}/></div><Dropdown value={itemFilter} onChange={e=>setItemFilter(e.target.value)}><option value="all">{fl[0]}</option>{categoryOptions.map(([id,name])=><option key={id} value={id}>{String(name)}</option>)}</Dropdown></div>}{section===3?<div className="character-items currency-grid"><div className="character-item character-icon-item"><SnapshotIcon row={[w[1],x[6],"inv_misc_coin_01"]} currency={true} region={region}/><div className="character-item-text"><b>{w[1]}</b><span className="money-parts">{(x[0]==="LC3"?[Math.floor(+x[6]/10000),Math.floor(+x[6]/100)%100,+x[6]%100]:[+x[6],null,null]).map((v,i)=><span key={i} style={{color:["#ffd45b","#c9ced6","#d99161"][i]}}>{v===null?"—":fmt(String(v))} { ["g","s","c"][i]}</span>)}</span></div></div>{filteredRows.map((r:string[],i:number)=><button type="button" key={i} className="character-item character-icon-item item-page-trigger" onClick={()=>void openWowheadCurrency(r[3],r[0],language,edition)}><SnapshotIcon row={r} currency={true} region={region}/><div className="character-item-text"><b>{r[0]}</b><span>× {fmt(r[1])}</span></div><ExternalLink className="item-external-icon" size={13} aria-hidden="true"/></button>)}</div>:!snap?<p>{w[6]}</p>:<>{filteredRows.length===0?<p>{w[8]}</p>:<PageGrid language={language} enabled={section<2} resetKey={JSON.stringify([section,x[1],itemQuery,itemFilter])} className={`character-items ${section<2?"snapshot-compact":""}`} items={filteredRows as string[][]} render={(r,i)=>section<2?<SnapshotItem key={i} row={r} region={region} language={language} edition={edition}/>:<div key={i} className={`character-item ${"character-icon-item"}`}>{section===2?<ReputationIcon name={r[0]}/>:<SnapshotIcon row={r} currency={section===3} region={region}/>}<div className="character-item-text"><b>{r[0]}</b>{section===2?<><div className="reputation-standing"><span>{fmt(r[2])} / {fmt(r[4])}</span>{Number.isInteger(+r[1])&&+r[1]>=1&&+r[1]<=8&&<strong style={{color:["#ef7777","#ef7777","#e5a36d","#d9c477","#8ed49d","#8ed49d","#77d5bc","#77d5bc"][+r[1]-1]}}>{translate(language,["Hasserfüllt","Feindselig","Unfreundlich","Neutral","Freundlich","Wohlwollend","Respektvoll","Ehrfürchtig"][+r[1]-1])}</strong>}</div><div className="reputation-progress" role="progressbar" aria-label={r[0]} aria-valuemin={0} aria-valuemax={Math.max(1,+r[4]- +r[3])} aria-valuenow={Math.min(Math.max(1,+r[4]- +r[3]),Math.max(0,+r[2]- +r[3]))}><span style={{width:`${Math.min(100,Math.max(0,(+r[2]- +r[3])/Math.max(1,+r[4]- +r[3])*100))}%`,background:["#ef7777","#ef7777","#e5a36d","#d9c477","#8ed49d","#8ed49d","#77d5bc","#77d5bc"][+r[1]-1]||"#b5a2e8"}}/></div></>:<span>× {fmt(r[1])}</span>}</div></div>}/>}</>}</div>;
 return <article className="character-dashboard">{edition && <div className="character-armory"><Armory onBuild={onBuild} key={`${edition}:${region}:${x[1]}:${surname}`} edition={edition} language={language} revision={0} embedded rosterPanel={rosterPanel} capturedLabel={capturedTime?`${w[7]}: ${new Date(capturedTime*1000).toLocaleString(language)}`:undefined} snapshotPanel={snapshotPanel} snapshotLabels={w.slice(2,6)} snapshotSection={section} onSnapshotSection={setSection} onProfileChange={setArmoryFound} onResolvedName={onResolvedName} onRosterIcon={onRosterIcon} initialCharacter={{region,a:edition==="forever"?first:(x[9]||x[2]).toLowerCase().replace(/ /g,"-"),b:edition==="forever"?surname:x[1]}}/></div>}{!edition && rosterPanel}{!armoryFound && <div className="character-heading"><Users size={30}/><div><h2>{x[1]}</h2><span>{[x[2],x[3]].filter(Boolean).join(" · ")}</span></div></div>}<div className="character-metrics">{(armoryFound?[]:[[w[0],x[4]],["iLvl",x[5]]]).map(([label,v])=><div key={label}><small>{label}</small><strong>{fmt(v)}</strong></div>)}</div>{!armoryFound && <><Dropdown value={String(section)} onChange={e=>setSection(Number(e.target.value))}>{w.slice(2,6).map((label,i)=><option key={i} value={String(i)}>{label}</option>)}</Dropdown>{snapshotPanel}</>}</article>;
}

function ReputationIcon({name}:{name:string}){const icons:Record<string,string>={darnassus:"achievement_character_nightelf_female",gnomeregangnome:"achievement_character_gnome_male",gnomeregan:"achievement_character_gnome_male",ironforge:"achievement_character_dwarf_male",stormwind:"achievement_character_human_male",orgrimmar:"achievement_character_orc_male","undercity":"achievement_character_undead_male",bootybay:"achievement_reputation_steamwheedlecartel",everlook:"achievement_reputation_steamwheedlecartel",gadgetzan:"achievement_reputation_steamwheedlecartel",ratchet:"achievement_reputation_steamwheedlecartel",powderfuse:"inv_misc_bomb_04"};const icon=icons[name.toLowerCase().replace(/\s/g,"")];return <div className="snapshot-icon"><Shield size={22}/>{icon&&<img src={`https://wow.zamimg.com/images/wow/icons/large/${icon}.jpg`} alt="" onError={e=>e.currentTarget.style.display="none"}/>}</div>}
const snapshotIconCache = new BoundedCache<string, Promise<string[]>>(256);
function SnapshotIcon({row,currency,region,edition,language="de"}:{row:string[];currency:boolean;region:string;edition?:string;language?:string}) {
 const [urls,setUrls]=useState<string[]>([]); const [index,setIndex]=useState(0);
 useEffect(()=>{let live=true;setUrls([]);setIndex(0);
 const raw=(row[2]||"").trim().split(/[\\/ ]/).pop()?.replace(/\.blp$/i,"").toLowerCase()||"";
 const id=currency?row[3]:row[5]; const key=JSON.stringify([raw,id,currency,region,row[0],edition,language]);
 let task=snapshotIconCache.get(key);if(!task){task=(async()=>{const out:string[]=[];const add=(name:string)=>{if(/^[a-z][a-z0-9_-]+$/i.test(name))out.push(`https://wow.zamimg.com/images/wow/icons/large/${name.toLowerCase()}.jpg`)};
 if(!/inv_misc_questionmark/i.test(raw))add(raw);if(currency){const known:Record<string,string>={"ehrenpunkte":"spell_holy_championsbond","honor points":"spell_holy_championsbond","honor":"spell_holy_championsbond"};add(known[row[0].toLowerCase()]||"");}
 if(/^\d+$/.test(raw))out.push(`https://wow.zamimg.com/images/wow/icons/large/${raw}.jpg`,`https://wago.tools/api/casc/${raw}`);
 if(/^\d+$/.test(id||"")){if(!currency){const data=await resolveItem(id,edition,language);if(data.icon)out.push(data.icon);}else try{const icon=await invoke<string>("snapshot_icon",{id:Number(id),currency});if(icon)out.push(icon)}catch{} if(!currency){try{const r=await invoke<any>("armory_request",{path:`/v1/${edition==="forever"?"forever":"retail"}/${region}/media/item/${id}`});const icon=r.data?.assets?.find((a:any)=>a.key==="icon")?.value;if(typeof icon==="string"&&icon.startsWith("https://"))out.push(icon)}catch{}}}
 return [...new Set(out)];})();snapshotIconCache.set(key,task);void task.then(v=>{if(!v.length||!currency)snapshotIconCache.delete(key)});}
 void task.then(v=>{if(live)setUrls(v)});return()=>{live=false};},[row[0],row[2],row[3],row[5],currency,region,edition,language]);
 return <div className="snapshot-icon">{currency?<Coins size={22}/>:<Package size={22}/>} {urls[index]&&<img key={urls[index]} src={urls[index]} alt="" onError={()=>setIndex(i=>i+1)}/>}</div>;
}
const itemDetailsCache = new BoundedCache<string, any>(128);
function validItemClass(v:unknown):boolean {return (typeof v==="number"||typeof v==="string"&&/^\d+$/.test(v.trim()))&&Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<=255;}
const classificationCache=new BoundedCache<string,any>(256);
const pendingItemRequests=new Map<string,Promise<any>>();
function cachedItemRequest(key:string):Promise<any>{
 if(classificationCache.has(key))return Promise.resolve(classificationCache.get(key));
 const storageKey="lotus.itemdata.v2:"+key;
 try{const saved=JSON.parse(localStorage.getItem(storageKey)||"null");if(saved&&saved.until>Date.now()){classificationCache.set(key,saved.data);return Promise.resolve(saved.data);}}catch{}
 const existing=pendingItemRequests.get(key);if(existing)return existing;
 const task=invoke<any>("armory_request",{path:key}).then(r=>{if(r.status!==200||!r.data)return null;classificationCache.set(key,r.data);try{const d=r.data;const data=key.includes("/item-classes/")?d:{item_class:d.item_class??d.preview_item?.item_class};localStorage.setItem(storageKey,JSON.stringify({until:Date.now()+7*86400000,data}));}catch{}return r.data;}).catch(()=>null).finally(()=>pendingItemRequests.delete(key));pendingItemRequests.set(key,task);return task;
}

function SnapshotItem({row,region,language,edition}:{row:string[];region:string;language:string;edition?:string}) {
 const [open,setOpen]=useState(false), [detail,setDetail]=useState<any>(null);
 const anchor=useRef<HTMLDivElement>(null), tip=useRef<HTMLDivElement>(null);
 const remote=useItemData(row[5],edition,language);
 const id=row[5], key=`/v1/studio/${region}/item-detail/${id}/${edition==="forever"?"forever":"retail"}/${language}`;
 useEffect(()=>{if(!open||!/^\d+$/.test(id||""))return;let live=true;setDetail(itemDetailsCache.get(key)||null);if(itemDetailsCache.has(key))return;const timer=window.setTimeout(()=>{invoke<any>("armory_request",{path:key}).then(r=>{if(r.status===200&&r.data){itemDetailsCache.set(key,r.data);if(live)setDetail(r.data);}}).catch(()=>{});},180);return()=>{live=false;clearTimeout(timer)};},[open,key,id]);
 useEffect(()=>{if(!open)return;const place=()=>{const a=anchor.current?.getBoundingClientRect(),b=tip.current;if(!a||!b)return;b.style.left=`${Math.max(8,Math.min(a.left,window.innerWidth-b.offsetWidth-8))}px`;b.style.top=`${Math.max(8,Math.min(a.bottom+6+b.offsetHeight<=window.innerHeight?a.bottom+6:a.top-b.offsetHeight-6,window.innerHeight-b.offsetHeight-8))}px`;};place();window.addEventListener("scroll",place,true);window.addEventListener("resize",place);return()=>{window.removeEventListener("scroll",place,true);window.removeEventListener("resize",place);};},[open,detail,remote]);
 const d=detail?.preview_item||detail||{}, label=(v:any)=>typeof v==="string"?v:typeof v?.name==="string"?v.name:"";
 const color=itemQualityColor(resolvedQuality(remote.tooltip,d.quality??detail?.quality),"#fff");
 const white="#ffffff", green="#1eff00", yellow="#ffd100";
 const apiColor=(v:any,fallback:string)=>v&&[v.r,v.g,v.b].every(n=>typeof n==="number"&&Number.isFinite(n))?`rgb(${[v.r,v.g,v.b].map(n=>Math.max(0,Math.min(255,n))).join(",")})`:fallback;
 const lines=[...weaponLines(d).map(text=>({text,color:white})),{text:label(d.binding),color:white},{text:label(d.inventory_type),color:white},{text:label(d.item_subclass),color:white},...(Array.isArray(d.stats)?d.stats.map((v:any)=>({text:label(v.display?.display_string)||`${v.value??""} ${label(v.type)}`,color:apiColor(v.display?.color,v.is_negated?"#808080":v.is_equip_bonus?green:white)})):[]),...(Array.isArray(d.enchantments)?d.enchantments.map((v:any)=>({text:label(v.display_string),color:green})):[]),...(Array.isArray(d.spells)?d.spells.map((v:any)=>({text:label(v.description)||label(v.spell),color:green})):[]),{text:label(d.description),color:yellow},{text:label(d.requirements?.level?.display_string),color:white}].filter(v=>v.text);

 return <div ref={anchor} className="character-item character-icon-item snapshot-item item-page-trigger" role="link" tabIndex={0} onClick={()=>{setOpen(false);void openWowheadItem(id,row[0],language,edition)}} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setOpen(false);void openWowheadItem(id,row[0],language,edition)}}} onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)} onFocus={()=>setOpen(true)} onBlur={()=>setOpen(false)}><SnapshotIcon row={row} currency={false} region={region} edition={edition} language={language}/><div className="character-item-text"><b style={{color}}>{row[0]}</b><span>× {Number(row[1]).toLocaleString(language)}</span></div><ExternalLink className="item-external-icon" size={13} aria-hidden="true"/> {open&&createPortal(<div ref={tip} role="tooltip" className="armory-tooltip armory-floating-tooltip snapshot-tooltip" style={{left:8,top:8}}>{remote.tooltip?<ItemTooltip html={remote.tooltip} quality={d.quality??detail?.quality}/>:<><strong style={{color}}>{label(detail?.name)||row[0]}</strong>{lines.map((line,i)=><span key={i} style={{color:line.color}}>{line.text}</span>)}</>}<span>× {Number(row[1]).toLocaleString(language)}</span></div>,document.body)}</div>;
}
