import { build } from "esbuild";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const out = await build({
  entryPoints: ["src/talentModel.ts"],
  bundle: true,
  format: "esm",
  write: false,
});
const m = await import(
  "data:text/javascript;base64," +
    Buffer.from(out.outputFiles[0].contents).toString("base64")
);
const trees = JSON.parse(readFileSync("public/talents.json", "utf8"));
let count = 0;
for (const tree of trees)
  for (const e of tree.subTreeNodes[0].entries) {
    const hero = e.traitSubTreeId,
      p = m.start(tree, hero);
    const code = m.exportCode(tree, p);
    const result = m.importCode(trees, code);
    assert.equal(result.hero, hero);
    assert.equal(result.tree.specId, tree.specId);
    assert.equal(m.exportCode(tree, result.picks), code);
    assert.throws(() => m.importCode(trees, code + "A"));
    count++;
  }
for (const code of readFileSync("test-builds.txt", "utf8")
  .trim()
  .split(/\s+/)) {
  const { tree, hero, picks } = m.importCode(trees, code);
  assert.deepEqual(
    m.lanes.map((l) => m.spent(m.nodes(tree, l, hero), picks)),
    [34, 34, 13],
  );
  assert.equal(m.exportCode(tree, picks), code);
}
const t = trees[0],
  h = t.subTreeNodes[0].entries[0].traitSubTreeId,
  p = m.start(t, h);
const n = t.specNodes.find((n) => n.reqPoints);
p[n.id] = { nodeId: n.id, entryId: n.entries[0].id, rank: 1 };
assert(m.violation(t, h, p));
console.log(count, "hero combinations, three full builds and point gating OK");
