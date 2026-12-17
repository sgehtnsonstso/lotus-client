/**
 * Types for the per-spec entries of Raidbots' public talent data
 * (https://www.raidbots.com/static/data/live/talents.json) — the same
 * `Trait*` DB2 data the game client uses, with node positions and icons.
 *
 * Only the fields this module relies on are typed; the JSON carries more.
 */

export type NodeType = "single" | "choice" | "tiered" | "subtree";

export interface TalentEntry {
  /** TraitNodeEntry ID. This is the `id` WCL reports in `combatantInfo.talentTree[]`. */
  id: number;
  definitionId?: number;
  maxRanks: number;
  type: "active" | "passive" | "subtree";
  name: string;
  spellId?: number;
  icon?: string;
  /** Display order within a choice node; the export string's choice index follows this order. */
  index?: number;
  /** subtree entries only */
  traitSubTreeId?: number;
  nodes?: number[];
}

export interface TalentNode {
  /** TraitNode ID. This is `nodeID` in WCL's combatantInfo. */
  id: number;
  name: string;
  type: NodeType;
  posX: number;
  posY: number;
  maxRanks?: number;
  entryNode?: boolean;
  /** Granted automatically (not purchased) — e.g. the first hero node. */
  freeNode?: boolean;
  freeLevel?: number;
  subTreeId?: number;
  requiresNode?: number;
  next: number[];
  prev: number[];
  entries: TalentEntry[];
}

export interface SpecTalentTree {
  traitTreeId: number;
  className: string;
  classId: number;
  specName: string;
  specId: number;
  classNodes: TalentNode[];
  specNodes: TalentNode[];
  heroNodes: TalentNode[];
  subTreeNodes: TalentNode[];
  /**
   * Every node ID in the class tree (all specs + all hero trees), ascending.
   * Equivalent to `C_Traits.GetTreeNodes(treeID)` — the order the loadout
   * string is written in.
   */
  fullNodeOrder: number[];
}

/** Indexed view of a spec tree used by the encoder/decoder and the renderer. */
export class TalentTreeIndex {
  readonly nodesById: ReadonlyMap<number, TalentNode>;

  constructor(readonly tree: SpecTalentTree) {
    const map = new Map<number, TalentNode>();
    for (const group of [tree.classNodes, tree.specNodes, tree.heroNodes, tree.subTreeNodes]) {
      for (const node of group) map.set(node.id, node);
    }
    this.nodesById = map;
  }

  get specId(): number {
    return this.tree.specId;
  }

  /** Node IDs in loadout-string order. */
  get nodeOrder(): readonly number[] {
    return this.tree.fullNodeOrder;
  }

  node(nodeId: number): TalentNode | undefined {
    return this.nodesById.get(nodeId);
  }

  /** Entries of a node in the order the game presents them (choice index order). */
  orderedEntries(node: TalentNode): TalentEntry[] {
    return [...node.entries].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  }

  isChoiceNode(node: TalentNode): boolean {
    return node.type === "choice" || node.type === "subtree";
  }

  maxRanks(node: TalentNode): number {
    return node.maxRanks ?? node.entries[0]?.maxRanks ?? 1;
  }
}

/** Pick one spec out of the full talents.json array. */
export function findSpecTree(all: SpecTalentTree[], specId: number): SpecTalentTree | undefined {
  return all.find((t) => t.specId === specId);
}
