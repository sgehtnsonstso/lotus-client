/**
 * Encode / decode Blizzard class-talent loadout strings.
 *
 * Format reference: Blizzard_ClassTalentImportExport.lua (Blizzard_PlayerSpells).
 *
 *   HEADER
 *     serialization version   8 bits   (currently 2)
 *     spec ID                16 bits
 *     tree hash             128 bits   (16 × 8-bit; third parties may zero-fill)
 *   PER NODE, in C_Traits.GetTreeNodes order (== talents.json `fullNodeOrder`)
 *     isNodeSelected          1 bit
 *       isNodePurchased       1 bit
 *         isPartiallyRanked   1 bit
 *           ranksPurchased    6 bits   (only when partially ranked)
 *         isChoiceNode        1 bit
 *           choiceEntryIndex  2 bits   (zero-based)
 */

import { ExportStream, ImportStream } from "./bitstream.js";
import type { TalentTreeIndex } from "./talentTree.js";

export const SERIALIZATION_VERSION = 2;
const BITS_VERSION = 8;
const BITS_SPEC_ID = 16;
const BITS_RANKS = 6;
const TREE_HASH_BYTES = 16;

/** One talent as WCL reports it in `combatantInfo.talentTree[]`. */
export interface WclTalent {
  /** TraitNode ID */
  nodeID: number;
  /** TraitNodeEntry ID (WCL calls this `id`) */
  id: number;
  rank: number;
}

/** Normalised selection, produced by the decoder and accepted by the encoder. */
export interface TalentSelection {
  nodeId: number;
  entryId: number;
  rank: number;
  /** Granted rather than purchased (free node). */
  granted?: boolean;
}

export interface EncodeOptions {
  /** Defaults to the tree's spec. Pass explicitly when encoding an off-spec loadout. */
  specId?: number;
  /** 16 bytes; zero-filled when omitted (game skips tree validation on import). */
  treeHash?: readonly number[];
  /**
   * When a WCL entry references a node/entry not present in the tree data
   * (e.g. tree data is a patch behind), skip it instead of throwing.
   */
  ignoreUnknownNodes?: boolean;
}

export interface DecodedLoadout {
  version: number;
  specId: number;
  treeHash: number[];
  selections: TalentSelection[];
}

/** Convert WCL's `talentTree` array into selections (drops rank-0 slots). */
export function selectionsFromWcl(talents: readonly WclTalent[]): TalentSelection[] {
  return talents
    .filter((t) => t.rank > 0)
    .map((t) => ({ nodeId: t.nodeID, entryId: t.id, rank: t.rank }));
}

export function encodeLoadout(
  tree: TalentTreeIndex,
  selections: readonly TalentSelection[],
  options: EncodeOptions = {},
): string {
  // Resolve everything up front so a bad entry never leaves a half-written node.
  const byNode = new Map<number, TalentSelection & { choiceIndex: number }>();
  for (const sel of selections) {
    if (sel.rank <= 0) continue;
    const node = tree.node(sel.nodeId);
    if (!node) {
      if (options.ignoreUnknownNodes) continue;
      throw new Error(`Unknown talent node ${sel.nodeId} for spec ${tree.specId}`);
    }
    let choiceIndex = -1;
    if (tree.isChoiceNode(node)) {
      const entries = tree.orderedEntries(node);
      choiceIndex = entries.findIndex((e) => e.id === sel.entryId);
      if (choiceIndex < 0) {
        if (options.ignoreUnknownNodes) continue;
        throw new Error(
          `Node ${sel.nodeId}: entry ${sel.entryId} not among choices [${entries.map((e) => e.id).join(", ")}]`,
        );
      }
      if (choiceIndex > 3) throw new RangeError(`Node ${sel.nodeId}: choice index ${choiceIndex} exceeds 2 bits`);
    }
    byNode.set(sel.nodeId, { ...sel, choiceIndex });
  }

  const treeHash = options.treeHash ?? new Array<number>(TREE_HASH_BYTES).fill(0);
  if (treeHash.length !== TREE_HASH_BYTES) {
    throw new RangeError(`treeHash must be ${TREE_HASH_BYTES} bytes`);
  }

  const stream = new ExportStream();
  stream.addValue(BITS_VERSION, SERIALIZATION_VERSION);
  stream.addValue(BITS_SPEC_ID, options.specId ?? tree.specId);
  for (const byte of treeHash) stream.addValue(8, byte);

  for (const nodeId of tree.nodeOrder) {
    const sel = byNode.get(nodeId);
    if (!sel) {
      stream.addValue(1, 0);
      continue;
    }
    const node = tree.node(nodeId)!;
    stream.addValue(1, 1); // selected

    // Blizzard: isNodePurchased = ranksPurchased > 0. Free (granted) nodes are
    // selected-but-not-purchased and carry no further data.
    const purchased = !(sel.granted ?? node.freeNode === true);
    stream.addValue(1, purchased ? 1 : 0);
    if (!purchased) continue;

    const maxRanks = tree.maxRanks(node);
    const partiallyRanked = sel.rank !== maxRanks;
    stream.addValue(1, partiallyRanked ? 1 : 0);
    if (partiallyRanked) {
      if (sel.rank < 1 || sel.rank >= maxRanks) {
        throw new RangeError(`Node ${nodeId}: rank ${sel.rank} out of range 1..${maxRanks - 1}`);
      }
      stream.addValue(BITS_RANKS, sel.rank);
    }

    const isChoice = sel.choiceIndex >= 0;
    stream.addValue(1, isChoice ? 1 : 0);
    if (isChoice) stream.addValue(2, sel.choiceIndex);
  }

  return stream.toString();
}

export function decodeLoadout(tree: TalentTreeIndex, exportString: string): DecodedLoadout {
  const stream = new ImportStream(exportString);
  const headerBits = BITS_VERSION + BITS_SPEC_ID + TREE_HASH_BYTES * 8;
  if (stream.totalBits < headerBits) throw new Error("Export string too short for header");

  const version = stream.extractValue(BITS_VERSION)!;
  const specId = stream.extractValue(BITS_SPEC_ID)!;
  const treeHash: number[] = [];
  for (let i = 0; i < TREE_HASH_BYTES; i++) treeHash.push(stream.extractValue(8)!);

  if (version !== SERIALIZATION_VERSION) {
    throw new Error(`Unsupported serialization version ${version}`);
  }

  const selections: TalentSelection[] = [];
  for (const nodeId of tree.nodeOrder) {
    const selected = stream.extractValue(1);
    if (selected === undefined) throw new Error("Export string ended before all nodes were read");
    if (selected !== 1) continue;

    const node = tree.node(nodeId);
    if (!node) throw new Error(`Tree data has no node ${nodeId} listed in fullNodeOrder`);
    const entries = tree.orderedEntries(node);
    const maxRanks = tree.maxRanks(node);

    const purchased = stream.extractValue(1) === 1;
    if (!purchased) {
      selections.push({ nodeId, entryId: entries[0]?.id ?? 0, rank: 1, granted: true });
      continue;
    }

    let rank = maxRanks;
    if (stream.extractValue(1) === 1) rank = stream.extractValue(BITS_RANKS)!;

    let entryId = entries[0]?.id ?? 0;
    if (stream.extractValue(1) === 1) {
      const index = stream.extractValue(2)!;
      const entry = entries[index];
      if (!entry) throw new Error(`Node ${nodeId}: choice index ${index} has no entry`);
      entryId = entry.id;
    }

    selections.push({ nodeId, entryId, rank });
  }

  return { version, specId, treeHash, selections };
}
