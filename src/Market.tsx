import {SearchClear,SearchGlyph} from './SearchClear';
import {uiText} from "./i18n";
import { Webview } from "@tauri-apps/api/webview";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { LogicalPosition, LogicalSize } from "@tauri-apps/api/dpi";
import { Coins, Package, Search, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { realmGroup } from "./realmType";
import { invoke } from "./apiCache";
import { Dropdown } from "./Dropdown";
import { translate } from "./i18n";
export function RealmPicker({
  language,
  region,
  realm,
  change,
}: {
  language: string;
  region: string;
  realm: string;
  change: (v: string) => void;
}) {
  const t = (k: string) => translate(language, k);
  const [items, set] = useState<any[]>([]),
    [err, fail] = useState(false),
    [revision, retry] = useState(0);
  useEffect(() => {
    let live = true;
    set([]);
    fail(false);
    invoke<any>("armory_request", { path: "/v1/retail/" + region + "/realms" })
      .then((r) => {
        if (!live) return;
        if (r.status !== 200 || !r.data?.realms?.length) throw Error();
        set(
          r.data.realms.filter((x:any)=>x.slug).map((x:any)=>({...x,name:typeof x.name==="string"?x.name:x.name?.en_GB||x.name?.en_US||x.slug})).sort((a:any, b:any) =>
            a.name.localeCompare(b.name, language),
          ),
        );
      })
      .catch(() => {
        if (live) fail(true);
      });
    return () => {
      live = false;
    };
  }, [region, revision, language]);
  return err ? (
    <>
      <div className="search-pill app-search-wrapper"><SearchGlyph/><input autoComplete="off"
        placeholder={t("Realm-Kürzel")}
        value={realm}
        onChange={(e) => change(e.target.value)}
       onKeyDown={e=>{if(e.key==='Escape'&&realm){e.preventDefault();e.stopPropagation();change("");}}}/><SearchClear value={realm} clear={()=>change("")}/></div>
      <button onClick={() => retry((x) => x + 1)}>{t("Neu laden")}</button>
    </>
  ) : (
    <Dropdown
      className="realm-choice"
      placeholder={t("Realm")}
      searchable
      searchPlaceholder={t("Suchen")}
      aria-label={uiText("Realm")}
      value={realm}
      onChange={(e) => change(e.target.value)}
      groupBy={(v) => {
        return v ? realmGroup(items.find((r) => r.slug === v)?.type, t("Weitere")) : "";
      }}
    >
      <option value="">{items.length ? "Realm" : "…"}</option>
      {items.map((x) => (
        <option key={x.slug} value={x.slug}>
          {x.name}
        </option>
      ))}
    </Dropdown>
  );
}
type Price = {rows:{gold:number;quantity:number}[];quantity:number;count:number;min:number|null;observedAt:number};
type Point = {time:number;price:number};
function NativeMarket({region,realm,language,edition}:{region:string;realm:string;language:string;edition:string}) {
 const t=(k:string)=>translate(language,k);
 const [item,setItem]=useState(""); const [selected,select]=useState("");
 const [matches,setMatches]=useState<{id:number;name:string}[]>([]);
 const [meta,setMeta]=useState<{name:string;icon?:string}|null>(null);
 const [price,setPrice]=useState<Price|null>(null); const [history,setHistory]=useState<Point[]>([]);
 const [scope,setScope]=useState("commodities"); const [busy,setBusy]=useState(false); const [error,fail]=useState(false);
 const [brokerRealms,setBrokerRealms]=useState<any[]>([]); const [brokerRealm,setBrokerRealm]=useState("");
 const [house,setHouse]=useState("2");
 const retail=edition==="retail"; const version=edition==="tbc"?"tbc-classic":edition==="mop"?"mop-classic":edition;
 const market=scope==="commodities"?scope:realm;
 const call=async(path:string)=>{const r=await invoke<any>("armory_request",{path:`/v1/studio/${region}/${path}`});if(r.status!==200)throw Error();return r.data;};
 useEffect(()=>{if(retail)return;let live=true;call(`market-realms/${version}`).then(d=>{if(live)setBrokerRealms(Array.isArray(d.data)?d.data:[]);}).catch(()=>{if(live)fail(true);});return()=>{live=false;};},[region,version]);
 const search=async()=>{setBusy(true);fail(false);setMatches([]);setPrice(null);setMeta(null);setHistory([]);select("");try{if(/^[1-9]\d{0,8}$/.test(item.trim())){await load(item.trim());}else{const locale:Record<string,string>={de:"de_DE",fr:"fr_FR",es:"es_ES",it:"it_IT",pt:"pt_BR",ru:"ru_RU"};setMatches(await call(`market-search/${encodeURIComponent(item.trim())}/${locale[language.split("-")[0]]||"en_US"}`));}}catch{fail(true);}finally{setBusy(false);}};
 const load=async(id:string)=>{select(id);setPrice(null);setMeta(null);setHistory([]);setBusy(true);fail(false);try{const m=await call(`market-item/${id}`).catch(()=>null);setMeta(m);if(!retail)return;const d:Price=await call(`market-price/${market}/${id}`);setPrice(d);const key=`lotus.market.history.${region}.${market}.${id}`;let points:Point[]=[];try{points=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(points))points=[];}catch{}if(d.min!==null){points=points.filter(p=>Number.isFinite(p.price)&&Number.isFinite(p.time)&&p.time>Date.now()-30*86400000);if(points.length&&d.observedAt-points[points.length-1].time<3600000)points.pop();points.push({time:d.observedAt,price:d.min});points=points.slice(-720);try{localStorage.setItem(key,JSON.stringify(points));}catch{}}setHistory(points);}catch{fail(true);}finally{setBusy(false);}};
 const fmt=new Intl.NumberFormat(language,{maximumFractionDigits:4});
 const query=new URLSearchParams({region});if(retail&&realm)query.set("realm",realm);if(!retail&&brokerRealm)query.set(edition==="forever"?"ruleset":"realm",brokerRealm);if(!retail)query.set("house",house);
 const url=`https://bootybaybroker.com/${version}/ah?${query}`;
 const low=Math.min(...history.map(p=>p.price)),high=Math.max(...history.map(p=>p.price));
 return <section className="native-market"><header><b>{t("Auktionshaus")} · {retail?"Blizzard":"Booty Bay Broker"}</b><button onClick={()=>invoke("open_description_link",{url}).catch(()=>fail(true))}><ExternalLink size={15}/> {uiText("Booty Bay Broker")}</button></header>
 {retail?<div className="market-bar"><Dropdown value={scope} onChange={e=>{setScope(e.target.value);setPrice(null);setHistory([]);select("");}}><option value="commodities">{t("Regionsweite Handelswaren")}</option><option value="realm">{uiText("Realm")}</option></Dropdown></div>:<><div className="market-bar"><Dropdown value={brokerRealm} onChange={e=>setBrokerRealm(e.target.value)}><option value="">{uiText("Realm")}</option>{brokerRealms.map(x=><option key={String(x.id)} value={String(x.id)}>{(Array.isArray(x.realms)?x.realms.map((r:any)=>r.name).filter(Boolean).join(", "):x.name)||String(x.id)}</option>)}</Dropdown><Dropdown value={house} onChange={e=>setHouse(e.target.value)}><option value="2">{t("Allianz")}</option><option value="6">{uiText("Horde")}</option>{edition==="forever"&&<option value="7">{t("Neutral")}</option>}</Dropdown></div><p>{t("Keine Daten für diese Spielversion")}</p></>}
 {retail&&<><div className="market-bar"><div className="search-pill app-search-wrapper"><SearchGlyph/><input autoComplete="off" value={item} placeholder={t("Gegenstand oder ID")} onChange={e=>setItem(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!busy&&item.trim().length&&market)void search();}}/><SearchClear value={item} clear={()=>setItem("")}/></div><button disabled={busy||!item.trim()||!market} onClick={search}><Search size={16}/>{t("Suchen")}</button></div>{matches.map(x=><button className="market-row" key={x.id} disabled={busy} onClick={()=>load(String(x.id))}>{x.name} · #{x.id}</button>)}{meta&&<div className="market-item">{meta.icon&&/^https:\/\//.test(meta.icon)&&<img src={meta.icon} alt=""/>}<strong>{meta.name} · #{selected}</strong></div>}{price&&<><div className="market-summary"><div><Coins size={19}/><strong>{price.min===null?"—":fmt.format(price.min)+" g / 1"}</strong></div><div><Package size={19}/><strong>{fmt.format(price.quantity)} ×</strong></div></div><p>{t("Angezeigte Angebote")} · {price.rows.length}/{price.count}</p>{price.rows.map((x,i)=><div className="market-row" key={i}><span>{x.quantity} ×</span><span>{fmt.format(x.gold/x.quantity)} {uiText("g / 1 ·")}{fmt.format(x.gold)} {uiText("g")}</span></div>)}<h4>{t("Lokaler Preisverlauf")}</h4>{history.length>1?<><svg className="market-chart" viewBox="0 0 600 120" role="img" aria-label={t("Lokaler Preisverlauf")}><polyline fill="none" stroke="currentColor" strokeWidth="2" points={history.map((p,i)=>`${10+i*580/(history.length-1)},${110-(p.price-low)/(high-low||1)*100}`).join(" ")}/></svg><p>{new Date(history[0].time).toLocaleDateString(language)} · {fmt.format(low)}–{fmt.format(high)} {uiText("g ·")}{new Date(history[history.length-1].time).toLocaleDateString(language)}</p></>:<p>{t("Noch keine Verlaufsdaten")}</p>}</>}{busy&&<p>{t("Suche läuft…")}</p>}</>}{error&&<p role="alert">{t("Nicht erreichbar")}</p>}</section>;
}

function BrokerEmbed({
  region,
  realm,
  language,
  edition,
}: {
  region: string;
  realm: string;
  language: string;
  edition: string;
}) {
  const [error, fail] = useState(false), [revision, retry] = useState(0);
  const host = useRef<HTMLDivElement>(null);
  const t = (k: string) => translate(language, k);
  const path = ["de", "fr", "it", "ru", "es"].includes(language) ? "/" + language : "";
  const query = new URLSearchParams({ region });
  if (realm) query.set(edition === "forever" ? "ruleset" : "realm", realm);
  const url = "https://bootybaybroker.com" + path + "/" + ({tbc:"tbc-classic",mop:"mop-classic"}[edition as "tbc"|"mop"] || edition) + "/ah?" + query;
  const external = () => invoke("open_description_link", { url }).catch(() => fail(true));
  useEffect(() => {
    if (!host.current) return;
    const el = host.current;
    let disposed = false, ready = false, child: Webview | undefined;
    fail(false);
    const sync = () => {
      if (disposed || !ready || !child) return;
      const r = el.getBoundingClientRect();
      const top = Math.max(0, r.top), left = Math.max(0, r.left);
      const width = Math.max(1, Math.min(r.right, window.innerWidth) - left);
      const height = Math.max(1, Math.min(r.bottom, window.innerHeight) - top);
      void child.setPosition(new LogicalPosition(left, top)).catch(() => {});
      void child.setSize(new LogicalSize(width, height)).catch(() => {});
    };
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    window.addEventListener("resize", sync);
    window.addEventListener("scroll", sync, true);
    try {
      const r = el.getBoundingClientRect();
      const web = new Webview(getCurrentWindow(), "broker-" + Date.now() + "-" + Math.random().toString(36).slice(2), { url, x: r.x, y: r.y, width: Math.max(1,r.width), height: Math.max(1,r.height) });
      child = web;
      void web.once("tauri://created", () => { if (disposed) void web.close().catch(() => {}); else { ready = true; sync(); } });
      void web.once("tauri://error", () => { if (!disposed) fail(true); });
    } catch { fail(true); }
    return () => { disposed = true; observer.disconnect(); window.removeEventListener("resize", sync); window.removeEventListener("scroll", sync, true); void child?.close().catch(() => {}); };
  }, [url, revision]);
  return <section className="broker-inline"><header><b>{uiText("Booty Bay Broker")}</b><button type="button" onClick={() => retry(x => x + 1)}>{t("Neu laden")}</button><button type="button" onClick={external}>{t("Im Browser öffnen")}</button></header>{error && <p role="alert">{t("Nicht erreichbar")}</p>}<div ref={host} className="broker-host" /></section>;
}

export function Market(props:{region:string;realm:string;language:string;edition:string}) {
 const [native,setNative]=useState(false);
 return <><div className="market-bar">{props.edition==="retail"&&<><button aria-pressed={!native} onClick={()=>setNative(false)}>{uiText("Booty Bay Broker")}</button><button aria-pressed={native} onClick={()=>setNative(true)}>{uiText("Blizzard")}</button></>}</div>{native&&props.edition==="retail"?<NativeMarket {...props}/>:<BrokerEmbed {...props}/>}</>;
}
