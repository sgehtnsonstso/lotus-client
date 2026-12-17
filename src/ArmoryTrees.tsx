import { BoundedCache } from "./boundedCache";
import {importCode, exportCode, start, type Picks} from "./talentModel";
import {rankDescription} from "./rankDescription";
import {uiText} from "./i18n";
import { talentLabel } from "./i18n";
import { useEffect, useState, type ReactNode } from "react";
import { invoke } from "./apiCache";
import { createPortal } from "react-dom";
import { translate } from "./i18n";
import type { Tree, Node } from "./talentModel";
type Data = Record<string, any>;
type Talent = {
  id: number;
  spellId?: number;
  entryId?: number;
  name: string;
  texture: string;
  x: number;
  y: number;
  rank: number;
  max: number;
  text: string;
  rankTexts?: string[];
  parents: number[];
  free?: boolean;
};
type Panel = {
  name: string;
  icon?: string;
  total: number;
  cols: number;
  rows: number;
  items: Talent[];
};
type Layout = { panels: Panel[]; unplaced: Data[] };
type Classic = {
  id: number;
  trees: { index: number; name: string; texture: string }[];
  talents: {
    id: number;
    tree: number;
    column: number;
    row: number;
    maxRank: number;
    spellId: number;
    name: string;
    texture: string;
    ranks: string[];
  }[];
  arrows: { from: number; to: number }[];
};
const artwork = (name: string) =>
  "https://wow.zamimg.com/images/wow/icons/medium/" +
  encodeURIComponent(name) +
  ".jpg";
const spell = (v: Data) =>
  v.spell_tooltip?.spell ?? v.tooltip?.spell ?? v.spell ?? v.talent?.spell;
const nameOf = (v: any): string => typeof v === "string" ? v.trim() :
  typeof v?.name === "string" ? v.name.trim() : "";
const title = (v: Data) => nameOf(v.talent) || nameOf(spell(v)) || nameOf(v) || nameOf(v.selected_talent);
const numeric = (v: any) => Number(v?.id ?? v) || 0;
const ids = (v: Data) => [v.id, v.talent, v.talent_id, v.spell_id, spell(v), v.selected_talent, v.node, v.node_id].map(numeric).filter(Boolean);
const rankOf = (v: Data, fallback = 1) => Number(v.rank ?? v.talent_rank ?? v.selected_rank ?? v.points ?? fallback);
const validExtra = (v: Data) => !!title(v) && rankOf(v) > 0;
const description = (v?: Data) =>
  v?.spell_tooltip?.description ||
  v?.tooltip?.description ||
  v?.description ||
  "";
const sum = (items: Talent[]) =>
  items.reduce((s, n) => s + (n.free ? 0 : n.rank), 0);
function classic(c: Classic, group: Data): Layout {
  const remaining = new Set<Data>(
    (group.specializations || []).flatMap((s: Data) => s.talents || []),
  );
  const panels = c.trees.map((t) => {
    const items = c.talents
      .filter((n) => n.tree === t.index)
      .map((n) => {
        const options = Array.from(remaining);
        const selected =
          options.find((v) => ids(v).includes(n.id) || ids(v).includes(n.spellId)) ||
          options.find((v) => title(v) === n.name);
        if (selected) remaining.delete(selected);
        const rank = selected ? rankOf(selected) : 0;
        return {
          id: n.id,
          spellId: n.spellId,
          name: selected ? title(selected) || n.name : n.name,
          texture: n.texture,
          x: n.column - 1,
          y: n.row - 1,
          rank,
          max: n.maxRank,
          text: description(selected) || n.ranks[Math.max(0, rank - 1)] || "",
          parents: c.arrows.filter((a) => a.to === n.id).map((a) => a.from),
        };
      });
    return {
      name: t.name,
      icon: t.texture,
      total: sum(items),
      cols: 4,
      rows: 7,
      items,
    };
  });
  return { panels, unplaced: [...remaining] };
}
function modern(tree: Tree, s: Data, lang: string): Layout {
  const load =
    s.loadouts?.find((x: Data) => x.is_active) || s.loadouts?.[0] || s;
  const selected: Data[] = [
    ...(load.selected_class_talents || []),
    ...(load.selected_spec_talents || []),
    ...(load.selected_hero_talents || []),
  ];
  const rest = new Set(selected);
  function find(n: Node) {
    return (
      [...rest].find(
        (v) =>
          ids(v).includes(n.id) ||
          n.entries.some(
            (e) =>
              ids(v).includes(e.id) ||
              (e.spellId && ids(v).includes(e.spellId)),
          ),
      ) ||
      [...rest].find((v) =>
        n.entries.some((e) => e.name && e.name === title(v)),
      )
    );
  }
  const hero = tree.heroNodes.find((n) => !!find(n))?.subTreeId;
  const panels: Panel[] = [];
  function panel(name: string, nodes: Node[]) {
    const list = nodes.filter((n) => n.name);
    if (!list.length) return;
    const x = Math.min(...list.map((n) => n.posX)),
      y = Math.min(...list.map((n) => n.posY));
    const items = list.map((n) => {
      const picked = find(n);
      if (picked) rest.delete(picked);
      const entry =
        n.entries.find(
          (e) =>
            (picked && ids(picked).includes(e.id)) ||
            (picked && e.spellId && ids(picked).includes(e.spellId)) ||
            (picked && title(picked) === e.name),
        ) || n.entries[0];
      const rank = Number(
        picked ? rankOf(picked) : n.freeNode ? 1 : 0,
      );
      return {
        id: n.id,
        spellId: entry.spellId,
        entryId: entry.id,
        name: picked ? title(picked) || entry.name : n.name,
        texture: entry.icon || "",
        x: (n.posX - x) / 600,
        y: (n.posY - y) / 600,
        rank,
        max: n.maxRanks || 1,
        free: n.freeNode,
        text: description(picked),
        parents: n.prev,
      };
    });
    panels.push({
      name,
      total: sum(items),
      cols: Math.max(...items.map((n) => n.x)) + 1,
      rows: Math.max(...items.map((n) => n.y)) + 1,
      items,
    });
  }
  panel(tree.className, tree.classNodes);
  if (hero)
    panel(
      tree.subTreeNodes[0].entries.find((e) => e.traitSubTreeId === hero)
        ?.name || translate(lang, "Heldentalente"),
      tree.heroNodes.filter((n) => n.subTreeId === hero),
    );
  panel(tree.specName, tree.specNodes);
  return {
    panels,
    unplaced: [
      ...rest,
      ...(s.pvp_talent_slots || [])
        .map((v: Data) => v.selected)
        .filter(Boolean),
    ],
  };
}
type LocalSpell = { name?: string; description?: string };
const spellCache = new BoundedCache<string, LocalSpell>(512);
export function Branch({ panel, retail, language, region, onChange, onSelect, canAdd }: { panel: Panel; retail: boolean; language: string; region: string; onChange?: (id: number, delta: number) => void; onSelect?: (id: number) => void; canAdd?: (id: number) => boolean }) {
  const [tip, show] = useState<{ n: Talent; x: number; y: number } | null>(
    null,
  );
  const [, refreshSpells] = useState(0);
  const spellPath = (id: number) => `/v1/${retail ? "retail" : "forever"}/${region}/spell/${id}/${language}`;
  const spellIds = [...new Set(panel.items.map(n => n.spellId).filter((id): id is number => !!id))].join(',');
  useEffect(() => {
    let live = true;
    const queue = spellIds.split(',').filter(Boolean).map(Number);
    async function worker() {
      while (live && queue.length) {
        const path = spellPath(queue.shift()!);
        if (spellCache.has(path)) continue;
        try { const r = await invoke<{status:number;data:LocalSpell}>("armory_request", {path});
          if (r.status === 200 && r.data?.name) { spellCache.set(path,r.data); if(live) refreshSpells(v=>v+1); }
        } catch {}
      }
    }
    void Promise.all(Array.from({length:3},worker));
    return () => { live=false; };
  }, [spellIds, retail, language, region]);
  const localized = tip?.n.spellId ? spellCache.get(spellPath(tip.n.spellId)) : undefined;
  const currentTip = tip && panel.items.find(n => n.id === tip.n.id);
  const hovered = currentTip || tip?.n;
  const tipText = hovered?.rankTexts ? rankDescription(hovered.rankTexts, hovered.rank, localized?.description) : (localized?.description || hovered?.text);
  const step = retail ? 46 : 58,
    w = panel.cols * step,
    h = panel.rows * step;
  const xy = (n: Talent) => [(n.x + 0.5) * step, (n.y + 0.5) * step];
  const reveal = (n: Talent, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    show({
      n,
      x: r.right + 322 < window.innerWidth ? r.right + 12 : r.left - 316,
      y: Math.max(8, Math.min(window.innerHeight - 252, r.top - 12)),
    });
  };
  useEffect(() => {
    const clear = () => show(null);
    window.addEventListener("scroll", clear, true);
    return () => window.removeEventListener("scroll", clear, true);
  }, []);
  return (
    <section className="inspect-branch" style={{ flex: `${panel.cols} 1 0`, minWidth: 0 }}>
      <header>
        {panel.icon && <img src={artwork(panel.icon)} alt="" />}
        <h3>{talentLabel(language,panel.name)}</h3>
        <strong>{panel.total}</strong>
      </header>
      <div className="inspect-grid-scroll"><div className="inspect-grid" style={{ width: w, height: h }}>
        <svg width={w} height={h} aria-hidden="true">
          {panel.items.flatMap((n) =>
            n.parents.map((id) => {
              const p = panel.items.find((v) => v.id === id);
              if (!p) return null;
              const [x, y] = xy(p),
                [a, b] = xy(n),
                angle = (Math.atan2(b - y, a - x) * 180) / Math.PI;
              const distance = Math.hypot(a - x, b - y) - (retail ? 18 : 22);
              return (
                <g
                  key={id + "-" + n.id}
                  transform={
                    "translate(" + x + " " + y + ") rotate(" + angle + ")"
                  }
                  className={p.rank >= p.max ? "linked" : ""}
                >
                  <path
                    d={"M0 0 H" + (distance - 4)}
                    stroke="currentColor"
                    strokeWidth={retail ? 2 : 4}
                  />
                  {!retail && (
                    <path
                      d={"M" + distance + " 0 l-9 -7 v14 Z"}
                      fill="currentColor"
                    />
                  )}
                </g>
              );
            }),
          )}
        </svg>
        {panel.items.map((n) => {
          const [x, y] = xy(n);
          return (
            <button
              type="button"
              className={
                "inspect-node " +
                (n.rank >= n.max ? "maxed" : n.rank ? "partial" : canAdd?.(n.id) ? "available" : "empty")
              }
              key={n.id}
              style={{ left: x, top: y }}
              aria-label={n.name + " " + n.rank + "/" + n.max}
              onClick={onChange ? () => { onSelect?.(n.id); onChange(n.id, 1); } : undefined}
              onContextMenu={onChange ? (e) => { e.preventDefault(); onSelect?.(n.id); onChange(n.id, -1); } : undefined}
              onMouseEnter={(e) => reveal(n, e.currentTarget)}
              onMouseLeave={() => show(null)}
              onFocus={(e) => reveal(n, e.currentTarget)}
              onBlur={() => show(null)}
              onKeyDown={(e) => {
                if (e.key === "Escape") show(null);
              }}
            >
              <span>{n.name.slice(0, 2)}</span>
              {n.texture && (
                <img
                  src={artwork(n.texture)}
                  alt=""
                  onError={(e) => (e.currentTarget.hidden = true)}
                />
              )}
              <small>
                {n.rank}/{n.max}
              </small>
            </button>
          );
        })}
      </div></div>
      {tip &&
        createPortal(
          <div
            className="wow-tip inspect-tip"
            role="tooltip"
            style={{ left: tip.x, top: tip.y }}
          >
            <b>{localized?.name || tip.n.name}</b>
            <div>
              {currentTip?.rank ?? tip.n.rank}/{tip.n.max}
            </div>
            {tipText && <p>{tipText?.replace(/\|c[0-9a-f]{8}|\|r/gi, "")}</p>}
          </div>,
          document.body,
        )}
    </section>
  );
}
export function ArmoryTrees({
  edition,
  profile,
  data,
  language,
  region,
  fallback,
  onBuild,
}: {
  edition: string;
  profile: Data;
  data: Data;
  language: string;
  region: string;
  fallback: ReactNode;
  onBuild?: (code:string,classic?:{id:number;picks:Record<number,number>})=>void;
}) {
  const forever = edition === "forever";
  const groups: Data[] = forever
    ? data.specialization_groups || []
    : data.specializations || [];
  const active = groups.findIndex((v) =>
    forever
      ? v.is_active
      : v.specialization?.id ===
        (data.active_specialization?.id ?? profile.active_spec?.id),
  );
  const index = active >= 0 ? active : groups.length === 1 ? 0 : -1;
  const [source, set] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    fetch(forever ? "/forever-trees.json" : "/talents.json")
      .then((r) => r.json())
      .then((v) => {
        if (mounted) set(v);
      })
      .catch(() => {
        if (mounted) set(false);
      });
    return () => {
      mounted = false;
    };
  }, [forever]);
  if (!groups[index] || source === false) return <>{fallback}</>;
  if (!source) return <p role="status">…</p>;
  const group = groups[index];
  const tree = forever
    ? source.classes.find((c: Classic) => c.id === profile.character_class?.id)
    : source.find((v: Tree) => v.specId === group.specialization?.id);
  if (!tree) return <>{fallback}</>;
  const layout = forever ? classic(tree, group) : modern(tree, group, language);
  const extras = layout.unplaced.filter(validExtra);
  let code=""; const classicBuild=forever&&!extras.length?{id:tree.id,picks:Object.fromEntries(layout.panels.flatMap(p=>p.items.filter(n=>n.rank>0).map(n=>[n.id,n.rank])))}:undefined;
  if(!forever){try{const load=group.loadouts?.find((x:Data)=>x.is_active)||group.loadouts?.[0]||group; const raw=load.talent_loadout_code||load.loadout_code||load.export_code; if(typeof raw==="string"){try{importCode(source,raw);code=raw}catch{}} if(!code){const nodes=layout.panels.flatMap(p=>p.items);const hero=tree.heroNodes.find((n:Node)=>nodes.some(v=>v.id===n.id&&v.rank>0))?.subTreeId; if(hero){const picks:Picks=start(tree,hero);for(const n of nodes){if(n.rank>0&&n.entryId)picks[n.id]={nodeId:n.id,entryId:n.entryId,rank:n.rank,granted:!!n.free};}const candidate=exportCode(tree,picks);importCode(source,candidate);code=candidate;}}}catch{}}

  const openLabels:Record<string,string>={de:"Im Talentrechner öffnen",en:"Open in talent calculator",fr:"Ouvrir dans le calculateur",es:"Abrir en calculadora de talentos",it:"Apri nel calcolatore talenti",pt:"Abrir na calculadora de talentos",pl:"Otwórz kalkulator talentów",ru:"Открыть калькулятор талантов"};
  return (
    <div className={"inspect-trees " + (forever ? "forever" : "retail")}>
      <div className="inspect-row">
        {layout.panels.map((p) => (
          <Branch panel={p} retail={!forever} language={language} region={region} key={language + index + p.name} />
        ))}
      </div>
      <div className="inspect-summary">{onBuild&&<button type="button" className="manage-pill" disabled={!code&&!classicBuild} onClick={()=>onBuild(code,classicBuild)}>{openLabels[language]||openLabels.en}</button>}
        {group.specialization?.name && <strong>{group.specialization.name}</strong>}
        <span>
          {translate(language, "Punkte")} ·{" "}
          <b>{layout.panels.map((p) => `${talentLabel(language,p.name)} ${p.total}`).join(" · ")}</b>
        </span>
      </div>
      {forever && extras.length > 0 && (
        <details className="inspect-extras">
          <summary>
            {translate(language, "Weitere")} · {extras.length}
          </summary>
          {extras.map((v, i) => (
            <div className="inspect-extra" key={i}>
              <div><b>{title(v)}</b><small>{rankOf(v)}</small></div>
              {description(v) && <p>{description(v)}</p>}
            </div>
          ))}
        </details>
      )}
      {forever && (
        <small className="inspect-credit">
          {uiText("Zephras · CC BY 4.0 ·")}{source.build}
        </small>
      )}
    </div>
  );
}
