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
