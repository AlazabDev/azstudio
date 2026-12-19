import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { generateCatalog } from "./generate-catalog.mjs";

const assets = generateCatalog();
test("inventory excludes listed-only zero-byte records and retains valid URLs", () => {
  assert.equal(assets.length, new Set(assets.map(a => a.id)).size);
  for (const a of assets) {
    assert.ok(a.bytes > 0);
    assert.match(a.url, /^https:\/\/res\.cloudinary\.com\/dxtrf2azn\//);
    assert.ok(a.format);
  }
});
test("all five supplied collections have assets", () => {
  for (const collection of ["designs","projects","retail","materials","models"]) assert.ok(assets.some(a=>a.collection===collection), collection);
});
test("featured assets exist in local and cloud inventories", () => {
  for (const name of ["designs_014","designs_129","designs_404","designs_038","designs_227","designs_454"]) {
    assert.ok(existsSync(new URL(`../src/assets/designs/${name}.jpg`, import.meta.url)));
    assert.ok(assets.some(a=>a.name===name), name);
  }
});
test("team photos match documented roster", () => {
  const readme=readFileSync(new URL("../src/assets/team/README.md",import.meta.url),"utf8");
  for (let i=1;i<=4;i++) {
    assert.ok(existsSync(new URL(`../src/assets/team/team-${i}.jpg`,import.meta.url)));
    assert.ok(readme.includes(`team-${i}.jpg`));
  }
});

test("portfolio covers all 1042 project, retail and concept images exactly once", () => {
  const groups = JSON.parse(readFileSync(new URL("../src/design/portfolio.generated.json",import.meta.url),"utf8"));
  const byId = new Map(assets.map(a=>[a.id,a]));
  const expected = assets.filter(a=>["designs","projects","retail"].includes(a.collection)).map(a=>a.id).sort();
  const ids = groups.flatMap(g=>g.assetIds);
  assert.equal(groups.length,11);
  assert.equal(ids.length,1042);
  assert.deepEqual(ids.sort(),expected);
  assert.equal(new Set(groups.map(g=>g.slug)).size,groups.length);
  for (const g of groups) {
    assert.equal(g.assetIds.length,g.count);
    assert.ok(g.assetIds.some(id=>byId.get(id)?.url===g.cover));
    assert.ok(g.assetIds.every(id=>byId.get(id)?.group===g.group));
  }
  assert.equal(groups.filter(g=>g.category!=="reference").reduce((n,g)=>n+g.count,0),50);
});
