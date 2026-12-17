import { BoundedCache } from "./boundedCache";
import {TalentClassIcon} from "./TalentClassIcon";
import {TalentOrder,type OrderStep} from './TalentOrder';
import {retailTooltip} from "./retailTooltip";
import {PlannerStats} from './PlannerStats';
import {uiText} from "./i18n";
import { talentLabel } from "./i18n";
import { Dropdown } from "./Dropdown";
import { createPortal } from "react-dom";
import { useEffect, useState, useRef } from "react";
import { invoke } from "./apiCache";
import { translate } from "./i18n";
import {
  nodes,
  spent,
  lanes,
  start,
  violation,
  pruneRefund,
  importCode,
  exportCode,
  type Tree,
  type Node,
  type Lane,
} from "./talentModel";
type Props = { language: string; prefix: string; initialCode?:string; editionControl?: React.ReactNode };
const tips = new BoundedCache<string, string>(512);
export function Talents(props: Props) {
  const [trees, set] = useState<Tree[]>();
  useEffect(() => {
    fetch("/talents.json")
      .then((r) => r.json())
      .then(set)
      .catch(() => set([]));
  }, []);
  return trees?.length ? (
    <Planner {...props} trees={trees} />
  ) : (
    <p>{trees ? translate(props.language, "Fehler") : "…"}</p>
  );
}
function Planner({ language, trees, initialCode, editionControl }: Props & { trees: Tree[] }) {
  const t = (key: string) => translate(language, key);
  const [tree, setTree] = useState(trees[0]),
    [hero, setHero] = useState(tree.subTreeNodes[0].entries[0].traitSubTreeId!),
    [picks, set] = useState(() => start(tree, hero));
  const [order,setOrder]=useState<OrderStep[]>([]);
  const [unknown,setUnknown]=useState(false);
  const [pinned, pin] = useState(false);
  const [focus, select] = useState(0),
    [code, write] = useState(""),
    [msg, notify] = useState("");
  const list = (["class", "hero", "spec"] as Lane[]).flatMap(l => nodes(tree,l,hero));
  const node = list.find((n) => n.id === focus) || list[0];
  const labels = {
    class: talentLabel(language,tree.className),
    spec: talentLabel(language,tree.specName),
    hero: t("Heldentalente"),
  };
  const viewport = useRef<HTMLDivElement>(null);
  const [availableWidth, setAvailableWidth] = useState(0);
  useEffect(() => { const el=viewport.current; if(!el)return; const fit=()=>setAvailableWidth(el.clientWidth); fit(); const observer=new ResizeObserver(fit); observer.observe(el); return ()=>observer.disconnect(); }, []);
  const positions = new Map<number, {x:number;y:number}>();
  let offset = 0;
  const panels: {lane:Lane;left:number;width:number}[] = [];
  for (const l of (["class", "hero", "spec"] as Lane[])) {
    const branch = nodes(tree,l,hero);
    if (!branch.length) continue;
    const left = Math.min(...branch.map(n=>n.posX)), top = Math.min(...branch.map(n=>n.posY));
    const panelWidth = Math.max(l==="hero"?220:360, Math.round((Math.max(...branch.map(n=>n.posX))-left)*.104)+68);
    const span = Math.round((Math.max(...branch.map(n=>n.posX))-left)*.104);
    panels.push({lane:l,left:offset,width:panelWidth});
    for (const n of branch) positions.set(n.id,{x:offset+Math.round((n.posX-left)*.104)+(panelWidth-span)/2,y:Math.round((n.posY-top)*.104)+76});
    offset += panelWidth+12;
  }
  const naturalWidth = offset - 12;
  const targetWidth = Math.max(naturalWidth, availableWidth);
  const extra = targetWidth - naturalWidth;
  let shift = 0;
  for (const panel of panels) {
    const growth = extra * panel.width / (naturalWidth - 12 * (panels.length - 1));
    for (const n of nodes(tree,panel.lane,hero)) {
      const pos=positions.get(n.id)!;
      pos.x=panel.left+shift+24+(pos.x-panel.left-24)*(panel.width+growth-48)/(panel.width-48);
    }
    panel.left+=shift; panel.width+=growth; shift+=growth;
  }
  offset=targetWidth+12;
  const x = (n:Node) => positions.get(n.id)!.x, y = (n:Node) => positions.get(n.id)!.y;
  const width = offset - 12,
    height = Math.max(...list.map(y)) + 34;
  const [hover, over] = useState<{ n: Node; x: number; y: number; entryId?: number } | null>(
    null,
  );
  const hovered =
    hover?.n.entries.find((e) => e.id === hover.entryId) ||
    hover?.n.entries.find((e) => e.id === picks[hover.n.id]?.entryId) ||
    hover?.n.entries[0];
  const spellIds = [...new Set(lanes.flatMap(l=>nodes(tree,l,hero)).flatMap(n=>n.entries.map(e=>e.spellId)).filter(Boolean))].join(',');
  const [, refreshTips] = useState(0);
  useEffect(()=>{
    let live=true;
    const queue=spellIds.split(',').filter(Boolean).map(Number);
    async function worker(){while(live&&queue.length){const spell=queue.shift()!;const key=language+spell;if(tips.has(key))continue;try{const raw=await invoke<string>('studio_tooltip',{spell,language});if(typeof raw==='string'&&raw){tips.set(key,retailTooltip(raw).join('\n'));if(live)refreshTips(v=>v+1);}}catch{}}}
    void Promise.all(Array.from({length:4},worker));return()=>{live=false};
  },[spellIds,language]);
  const hoverTip = tips.get(language+hovered?.spellId) || '';
  const tipName=(value:string,fallback:string)=>value.includes("\n")?value.split("\n")[0]:fallback
  function body(text:string){
    const lines=text.split("\n").filter(Boolean)
    if(lines.length>1)lines.shift()
    const begin=lines.findIndex(x=>x.length>39)
    return <div className="tal-spell">
      {lines.slice(0,begin<0?0:begin).map((x,i)=><div key={i}>{x}</div>)}
      {lines.slice(begin<0?0:begin).map((line,i)=><p key={i}>{line}</p>)}
    </div>
  }
  function reset(next: Tree) {
    const h = next.subTreeNodes[0].entries[0].traitSubTreeId!;
    setTree(next);
    setHero(h);
    set(start(next, h));setOrder([]);setUnknown(false);
    pin(false);
    select(0);
    notify("");
    write("");
  }
  function change(n: Node, delta: number, choice?: number) {
    pin(true);
    select(n.id);
    notify("");
    if (n.freeNode) return;
    const next = { ...picks },
      old = next[n.id];
    const rank = choice
      ? 1
      : Math.min(n.maxRanks || 1, (old?.rank || 0) + delta);
    if (rank < 1) delete next[n.id];
    else
      next[n.id] = {
        nodeId: n.id,
        rank,
        entryId: choice || old?.entryId || n.entries[0].id,
      };
    const result = delta < 0 ? pruneRefund(tree, hero, next) : next;
    const error = violation(tree, hero, result);
    if (error) return notify(t(error));
    set(result);
    setOrder(o=>{const previous=old?.rank||0;const kept=o.filter(s=>s.rank<=(result[s.id]?.rank||0));for(let r=previous+1;r<=rank;r++)kept.push({id:n.id,rank:r});return kept;});
    write("");
  }
  function load(raw: string) {
    try {
      const b = importCode(trees, raw.trim());
      setTree(b.tree);
      setHero(b.hero);
      set(b.picks);setOrder([]);setUnknown(true);
      pin(false);
      select(0);
      write(raw.trim());
      notify("✓");
    } catch {
      notify(t("Ungültiger Build"));
    }
  }
  useEffect(()=>{if(initialCode)load(initialCode)},[initialCode]);
  const gameCode = exportCode(tree, picks);
  async function copyGameCode() {
    try { await navigator.clipboard.writeText(gameCode); notify(t("Talentcode kopiert")); }
    catch { notify(t("Talentcode manuell kopieren")); }
  }
  const learnedNodes = lanes.flatMap(l=>nodes(tree,l,hero)).filter(n=>!!picks[n.id]?.rank);
  const classes = Array.from(new Set(trees.map((s) => s.className))).sort();
  return (
    <section className="talent">
      <PlannerStats language={language} used={lanes.reduce((sum,l)=>sum+spent(nodes(tree,l,hero),picks),0)} limit={lanes.reduce((sum,l)=>sum+tree.pointLevels[l].length,0)} learned={learnedNodes.length} full={learnedNodes.filter(n=>picks[n.id].rank===(n.maxRanks||1)).length} active={learnedNodes.filter(n=>n.entries.find(e=>e.id===picks[n.id].entryId)?.type==='active').length} passive={learnedNodes.filter(n=>n.entries.find(e=>e.id===picks[n.id].entryId)?.type==='passive').length} learnedEffects={learnedNodes.map(n=>{const e=n.entries.find(e=>e.id===picks[n.id].entryId)||n.entries[0];return {id:n.id,name:e.name,description:'',icon:e.icon,spellId:e.spellId,rank:picks[n.id].rank,max:n.maxRanks||1,retail:true}})}/>
      <div className="tal-row studio-toolbar">
        {editionControl}<strong>{uiText("Retail · 90")}</strong>
        <Dropdown
          value={tree.className}
          onChange={(e) =>
            reset(trees.find((v) => v.className === e.target.value)!)
          }
        >
          {classes.map((c) => (
            <option key={c} value={c}><span className="talent-class-label"><TalentClassIcon id={trees.find(v=>v.className===c)!.classId}/>{talentLabel(language,c)}</span></option>
          ))}
        </Dropdown>
        <Dropdown
          value={tree.specId}
          onChange={(e) =>
            reset(trees.find((v) => v.specId === +e.target.value)!)
          }
        >
          {trees
            .filter((v) => v.classId === tree.classId)
            .map((v) => (
              <option key={v.specId} value={v.specId}>
                {talentLabel(language,v.specName)}
              </option>
            ))}
        </Dropdown>
          <Dropdown
            value={hero}
            onChange={(e) => {
              const h = +e.target.value;
              setHero(h);
              set(start(tree, h, picks));setOrder(o=>o.filter(s=>!tree.heroNodes.some(n=>n.id===s.id)));
              pin(false);
              select(0);
              notify("");
              write("");
            }}
          >
            {tree.subTreeNodes[0].entries.map((e) => (
              <option key={e.id} value={e.traitSubTreeId}>
                {e.name}
              </option>
            ))}
          </Dropdown>
        <button onClick={copyGameCode}>{t("WoW-Talentcode kopieren")}</button>
        <small>{uiText("Raidbots · Wowhead")}</small>
      </div>

      <div className="talent-tree-frame">
      <div className="tal-grid talent-grid-all">
        <div className="tal-scroll" ref={viewport} onScroll={() => over(null)}><div className="tal-fit" style={{width,height}}>
          <div className="tal-sky" style={{ width, height }}>
            {panels.map(panel=><div key={panel.lane} className="inspect-branch retail-planner-branch" style={{left:panel.left,width:panel.width,height}}><header><h3>{labels[panel.lane]}</h3><strong>{spent(nodes(tree,panel.lane,hero),picks)}/{tree.pointLevels[panel.lane].length}</strong></header></div>)}
            <svg width={width} height={height} className="retail-planner-links">
              {list.flatMap((n) =>
                n.prev.map((id) => {
                  const prev = list.find((v) => v.id === id);
                  return prev ? (
                    <line
                      key={id + "-" + n.id}
                      x1={x(prev)}
                      y1={y(prev)}
                      x2={x(n)}
                      y2={y(n)}
                      stroke={picks[id] && picks[n.id] ? "#f3c769" : "#88848a"}
                      strokeWidth={3}
                    />
                  ) : null;
                }),
              )}
            </svg>
            {list.map((n) => {
              const pick = picks[n.id],
                e =
                  n.entries.find((v) => v.id === pick?.entryId) || n.entries[0];
              const isChoice = n.type === "choice" && n.entries.length > 1;
              const locked = !pick && !!violation(tree, hero, {...picks, [n.id]: {nodeId:n.id, entryId:e.id, rank:1}});
              return (
                <button
                  key={n.id}
                  className={
                    "tal-node " +
                    (pick ? "lit " + (pick.rank >= (n.maxRanks||1) ? "maxed " : "partial ") : "") + (locked ? "locked " : "") +
                    (n.type === "choice" ? "choice " : "") +
                    (node.id === n.id ? "focus" : "")
                  }
                  style={{ left: x(n), top: y(n) }}
                  aria-label={n.name}
                  onMouseMove={(ev) => {
                    if (!isChoice) return;
                    const r = ev.currentTarget.getBoundingClientRect();
                    const index = Math.min(n.entries.length - 1, Math.max(0, Math.floor((ev.clientX - r.left) / r.width * n.entries.length)));
                    over(h => h && h.entryId !== n.entries[index].id ? {...h, entryId: n.entries[index].id} : h);
                  }}
                  onMouseLeave={() => over(null)}
                  onFocus={() => select(n.id)}
                  onMouseEnter={(ev) => {
                    const r = ev.currentTarget.getBoundingClientRect();
                    over({
                      n,
                      x:
                        r.right + 316 < window.innerWidth
                          ? r.right + 10
                          : r.left - 316,
                      y: Math.max(
                        8,
                        Math.min(window.innerHeight - 120, r.top - 8),
                      ),
                    });

                    if (!pinned) select(n.id);
                  }}
                  onClick={(ev) => {
                    if (!isChoice) { change(n, 1); return; }
                    if (ev.detail === 0) { pin(true); select(n.id); return; }
                    const r = ev.currentTarget.getBoundingClientRect();
                    const index = Math.min(n.entries.length - 1, Math.max(0, Math.floor((ev.clientX - r.left) / r.width * n.entries.length)));
                    change(n, 1, n.entries[index].id);
                  }}
                  onContextMenu={(event) => {
                    event.preventDefault();
                    change(n, -1);
                  }}
                >
                  {isChoice ? <span className="tal-choice-options">
                    {n.entries.map(option => <span key={option.id} className={"tal-choice-option " + (pick?.entryId === option.id ? "chosen" : pick ? "unchosen" : "")}>
                      {option.icon ? <img alt={option.name} src={"https://wow.zamimg.com/images/wow/icons/medium/" + encodeURIComponent(option.icon) + ".jpg"} onError={ev => { ev.currentTarget.hidden = true; }} /> : null}
                      <span className="tal-choice-fallback">{option.name?.slice(0,2)}</span>
                    </span>)}
                  </span> : <>{e.name?.slice(0, 2)}
                  {e.icon && (
                    <img
                      key={e.icon}
                      alt=""
                      src={
                        "https://wow.zamimg.com/images/wow/icons/medium/" +
                        encodeURIComponent(e.icon) +
                        ".jpg"
                      }
                      onError={(ev) => (ev.currentTarget.hidden = true)}
                    />
                  )}
                  </>}
                  <small>
                    {pick?.rank || 0}/{n.maxRanks || 1}
                  </small>
                </button>
              );
            })}
          </div></div>
        </div>
          {hover &&
            hovered &&
            createPortal(
              <div
                role="tooltip"
                className="wow-tip"
                style={{ left: Math.max(8, hover.x), top: Math.min(hover.y, Math.max(8, window.innerHeight - 440)), maxHeight: `calc(100vh - ${Math.min(hover.y, Math.max(8, window.innerHeight - 440)) + 8}px)` }}
              >
                <b>{tipName(hoverTip,hovered.name)}</b>
                <div>
                  {picks[hover.n.id]?.rank || 0}/{hover.n.maxRanks || 1} ·{" "}
                  {hover.n.freeNode
                    ? t("Kostenlos")
                    : t("Punkte") + " ≥ " + (hover.n.reqPoints || 0)}
                </div>
                {body(hoverTip)}
              </div>,
              document.body,
            )}
      </div>
      </div>
      <TalentOrder language={language} unknown={unknown} steps={order.flatMap((step,i)=>{const l=lanes.find(l=>nodes(tree,l,hero).some(n=>n.id===step.id));if(!l)return [];const n=nodes(tree,l,hero).find(n=>n.id===step.id)!;const e=n.entries.find(e=>e.id===picks[n.id]?.entryId)||n.entries[0];const offset=unknown?Math.max(0,spent(nodes(tree,l,hero),picks)-order.filter(s=>nodes(tree,l,hero).some(n=>n.id===s.id)).length):0;const index=offset+order.slice(0,i).filter(s=>nodes(tree,l,hero).some(n=>n.id===s.id)).length;return [{level:tree.pointLevels[l][index]??0,effect:{id:n.id,name:e.name,description:'',icon:e.icon,spellId:e.spellId,rank:step.rank,max:n.maxRanks||1,retail:true}}]})}/>
      <div className="tal-row studio-toolbar">
        <label htmlFor="lotus-game-talent-code">{t("WoW-Talentcode")}</label>
        <input id="lotus-game-talent-code" style={{flex:1,minWidth:0}} readOnly value={gameCode} onFocus={e=>e.target.select()} />
          <Dropdown
            value={hero}
            onChange={(e) => {
              const h = +e.target.value;
              setHero(h);
              set(start(tree, h, picks));setOrder(o=>o.filter(s=>!tree.heroNodes.some(n=>n.id===s.id)));
              pin(false);
              select(0);
              notify("");
              write("");
            }}
          >
            {tree.subTreeNodes[0].entries.map((e) => (
              <option key={e.id} value={e.traitSubTreeId}>
                {e.name}
              </option>
            ))}
          </Dropdown>
        <button onClick={copyGameCode}>{t("Kopieren")}</button>
      </div>
      <div className="tal-row studio-toolbar">
        <input
          placeholder={t("Talente und Importcode")}
          value={code}
          onChange={(e) => write(e.target.value)}
        />
        <button onClick={() => load(code)}>{t("Importieren")}</button>
      </div>
      <p role="status">{msg}</p>
      <small>{t("Im Spiel: Talente öffnen, Importieren wählen und Code einfügen.")}</small>

    </section>
  );
}

