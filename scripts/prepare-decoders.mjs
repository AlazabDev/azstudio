import { mkdirSync, copyFileSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
const root=resolve("node_modules/three");
const out=resolve("public/decoders");
for(const [source, target] of [
 ["examples/jsm/libs/draco/gltf/draco_decoder.js","draco/draco_decoder.js"],
 ["examples/jsm/libs/draco/gltf/draco_wasm_wrapper.js","draco/draco_wasm_wrapper.js"],
 ["examples/jsm/libs/draco/gltf/draco_decoder.wasm","draco/draco_decoder.wasm"],
 ["examples/jsm/libs/basis/basis_transcoder.js","basis/basis_transcoder.js"],
 ["examples/jsm/libs/basis/basis_transcoder.wasm","basis/basis_transcoder.wasm"],
 ["examples/jsm/libs/draco/README.md","draco/README.md"],
 ["examples/jsm/libs/basis/README.md","basis/README.md"],
 ["LICENSE","THREE-LICENSE.txt"]
]) {
 const dest=resolve(out,target);
 mkdirSync(resolve(dest,".."),{recursive:true});
 copyFileSync(resolve(root,source),dest);
}
// model-viewer loads this URL via a classic script tag, not an ES module.
const meshopt=readFileSync(resolve(root,"examples/jsm/libs/meshopt_decoder.module.js"),"utf8");
const exportStatement=/export\s*\{\s*MeshoptDecoder\s*\};?\s*$/;
if (!exportStatement.test(meshopt)) throw new Error("Unexpected Meshopt module format");
rmSync(resolve(out,"meshopt_decoder.module.js"),{force:true});
writeFileSync(resolve(out,"meshopt_decoder.js"),meshopt.replace(exportStatement,""));
console.log("Prepared locally hosted GLB decoders");
