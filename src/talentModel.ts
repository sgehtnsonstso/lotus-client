import {
  TalentTreeIndex,
  ImportStream,
  decodeLoadout,
  encodeLoadout,
  type SpecTalentTree,
  type TalentNode,
  type TalentSelection,
} from "./vendor/wow-talent-export";
export type Node = TalentNode & { reqPoints?: number };
export type Lane = "class" | "spec" | "hero";
export type Tree = SpecTalentTree & { pointLevels: Record<Lane, number[]> };
export type Picks = Record<number, TalentSelection>;
export const lanes: Lane[] = ["class", "spec", "hero"];
export function nodes(tree: Tree, lane: Lane, hero: number): Node[] {
  return tree[
    (lane + "Nodes") as "classNodes" | "specNodes" | "heroNodes"
  ].filter((n) => n.name && (!n.subTreeId || n.subTreeId === hero));
}
export function start(tree: Tree, hero: number, keep: Picks = {}) {
  const selector = tree.subTreeNodes[0],
    option = selector.entries.find((x) => x.traitSubTreeId === hero)!;
  const picks: Picks = {
    [selector.id]: { nodeId: selector.id, entryId: option.id, rank: 1 },
  };
  for (const lane of lanes)
    for (const n of lane === "hero"
      ? tree.heroNodes
      : nodes(tree, lane, hero)) {
      if (n.freeNode)
        picks[n.id] = {
          nodeId: n.id,
          entryId: n.entries[0].id,
          rank: 1,
          granted: true,
        };
      else if (lane !== "hero" && keep[n.id]) picks[n.id] = keep[n.id];
    }
  return picks;
}
export function spent(list: Node[], p: Picks, before = Infinity) {
  return list.reduce(
    (sum, n) =>
      sum +
      (!n.freeNode && (n.reqPoints || 0) < before ? p[n.id]?.rank || 0 : 0),
    0,
  );
}
export function violation(tree: Tree, hero: number, p: Picks) {
  const all = lanes.flatMap((l) => nodes(tree, l, hero));
  const full = (id: number) =>
    !!p[id] && p[id].rank === (all.find((n) => n.id === id)?.maxRanks || 1);
  for (const lane of lanes) {
    const list = nodes(tree, lane, hero);
    if (spent(list, p) > tree.pointLevels[lane].length)
      return "Punktelimit erreicht";
    for (const n of list) {
      const pick = p[n.id];
      if (!pick || n.freeNode) continue;
      if (
        pick.rank < 1 ||
        pick.rank > (n.maxRanks || 1) ||
        !n.entries.some((e) => e.id === pick.entryId)
      )
        return "Ungültiger Build";
      if (n.reqPoints && spent(list, p, n.reqPoints) < n.reqPoints)
        return "Mehr Punkte im oberen Bereich nötig";
      if (
        (!n.entryNode && n.prev.length && !n.prev.some(full)) ||
        (n.requiresNode &&
          all.some((x) => x.id === n.requiresNode) &&
          !full(n.requiresNode))
      )
        return "Voraussetzung fehlt";
    }
  }
  return "";
}
// Refund only talents whose prerequisites are no longer satisfied, until stable.
export function pruneRefund(tree: Tree, hero: number, picks: Picks): Picks {
  const next = { ...picks };
  const all = lanes.flatMap(l => nodes(tree, l, hero));
  const full = (id: number) => !!next[id] && next[id].rank === (all.find(n => n.id === id)?.maxRanks || 1);
  let changed: boolean;
  do {
    changed = false;
    for (const lane of lanes) {
      const list = nodes(tree, lane, hero);
      for (const n of list) {
        if (!next[n.id] || n.freeNode) continue;
        if ((n.reqPoints && spent(list, next, n.reqPoints) < n.reqPoints) ||
            (!n.entryNode && n.prev.length && !n.prev.some(full)) ||
            (n.requiresNode && all.some(x => x.id === n.requiresNode) && !full(n.requiresNode))) {
          delete next[n.id];
          changed = true;
        }
      }
    }
  } while (changed);
  return next;
}
export function exportCode(tree: Tree, p: Picks) {
  return encodeLoadout(new TalentTreeIndex(tree), Object.values(p));
}
export function importCode(trees: Tree[], code: string) {
  if (!/^[A-Za-z0-9+/]{25,2048}$/.test(code)) throw Error();
  const stream = new ImportStream(code);
  stream.extractValue(8);
  const id = stream.extractValue(16);
  const tree = trees.find((x) => x.specId === id);
  if (!tree) throw Error();
  const idx = new TalentTreeIndex(tree),
    d = decodeLoadout(idx, code);
  if (encodeLoadout(idx, d.selections, { treeHash: d.treeHash }) !== code)
    throw Error();
  const selector = tree.subTreeNodes[0],
    sel = d.selections.find((x) => x.nodeId === selector.id);
  const hero = (
    sel
      ? selector.entries.find((e) => e.id === sel.entryId)
      : selector.entries[0]
  )?.traitSubTreeId;
  if (!hero) throw Error();
  const picks = start(tree, hero);
  for (const s of d.selections) {
    const n = idx.node(s.nodeId)!;
    if (
      (n.subTreeId && n.subTreeId !== hero && !n.freeNode) ||
      !!s.granted !== !!n.freeNode ||
      !n.name
    )
      throw Error();
    picks[n.id] = s;
  }
  if (violation(tree, hero, picks)) throw Error(violation(tree, hero, picks));
  return { tree, hero, picks };
}

// Import only exact node/entry matches; never silently substitute historical talents.
export function historicalBuild(trees:Tree[], talents:any[], spec:string):string {
 if(!Array.isArray(talents)||!talents.length)throw Error('empty');
 const candidates=trees.filter(t=>!spec||t.specName.toLowerCase()===String(spec).toLowerCase());
 const codes=new Set<string>();
 for(const tree of candidates)for(const option of tree.subTreeNodes[0]?.entries||[]){
  const hero=option.traitSubTreeId;if(!hero)continue;
  const picks=start(tree,hero);const all=[...lanes.flatMap(l=>nodes(tree,l,hero)),...tree.subTreeNodes];
  let valid=true;
  for(const x of talents){const n=all.find(n=>n.id===Number(x.nodeID??x.nodeId));const e=n?.entries.find(e=>e.id===Number(x.id));const rank=Number(x.rank);if(!n||!e||!Number.isInteger(rank)||rank<1||rank>(n.maxRanks||1)||(n===tree.subTreeNodes[0]&&e.traitSubTreeId!==hero)){valid=false;break;}picks[n.id]={nodeId:n.id,entryId:e.id,rank,granted:n.freeNode};}
  if(valid&&!violation(tree,hero,picks))try{codes.add(exportCode(tree,picks))}catch{}
 }
 if(codes.size!==1)throw Error('incompatible');return [...codes][0];
}
