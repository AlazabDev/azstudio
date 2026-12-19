import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
const dir=resolve("dist");
const read=p=>readFileSync(resolve(dir,p),"utf8");
const sitemap=read("sitemap.xml");
const locs=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(a=>new URL(a[1]));
assert.equal(locs.length,19);
for(const loc of locs) {
  assert.equal(loc.origin,"https://design.alazab.com");
  const html=read((loc.pathname==="/"?"index.html":loc.pathname.slice(1)+"/index.html"));
  assert.ok(html.includes(`href="${loc.href}"`));
  assert.ok(html.includes('content="index, follow"'));
}
assert.ok(read("404.html").includes('content="noindex, follow"'));
const assetRoutes=readdirSync(resolve(dir,"project"));
assert.ok(assetRoutes.length>=1591);
assert.ok(read("project/"+assetRoutes[0]+"/index.html").includes('content="noindex, follow"'));
const index=read("index.html");
for(const [,url] of index.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g))assert.ok(existsSync(resolve(dir,url.slice(1))),url);
for (const decoder of ["draco/draco_decoder.wasm","draco/draco_wasm_wrapper.js","basis/basis_transcoder.wasm","meshopt_decoder.js"]) assert.ok(existsSync(resolve(dir,"decoders",decoder)),decoder);
assert.ok(!existsSync(resolve(dir,".env")));
console.log("Production route metadata, 404, static assets and sitemap checks passed.");
