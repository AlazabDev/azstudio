import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const imageFormats = new Set(["jpg", "jpeg", "png", "webp", "avif"]);
const modelFormats = new Set(["glb", "3ds"]);
export const sources = [
  ["modern", "designs"], ["az", "projects"], ["img", "retail"],
  ["materials", "materials"], ["3d", "models"],
];
export function generateCatalog() {
  const result = new Map();
  for (const [filename, collection] of sources) {
    const data = JSON.parse(readFileSync(resolve(root, "src/assets/cloudinary", filename + ".json"), "utf8"));
    if (data.cloud_name !== "dxtrf2azn" || !Array.isArray(data.assets)) throw new Error(`Unexpected inventory: ${filename}`);
    for (const a of data.assets) {
      const format = (a.format ?? "").toLowerCase();
      if (a.status !== "active" || a.inventory_status !== "search_indexed" || a.bytes <= 0 || a.type !== "upload" || !(collection === "models" ? modelFormats : imageFormats).has(format)) continue;
      const url = new URL(a.secure_url);
      if (url.protocol !== "https:" || url.hostname !== "res.cloudinary.com" || !url.pathname.startsWith("/dxtrf2azn/")) throw new Error(`Unexpected URL in ${filename}`);
      if (!/^[a-f0-9]{32}$/i.test(a.asset_id)) throw new Error(`Unexpected asset ID: ${a.asset_id}`);
      const name = a.public_id.replace(/_[a-z0-9]{5,8}$/i, "");
      const group = collection === "materials" ? a.asset_folder.split("/").slice(-1)[0] : collection === "models" ? format.toUpperCase() : collection === "designs" ? "modern" : a.public_id.split(/[-_]/)[0].toLowerCase();
      if (!result.has(a.asset_id)) result.set(a.asset_id, { id:a.asset_id, name, collection, group, format, url:url.href, bytes:a.bytes });
    }
  }
  return [...result.values()];
}
const data = generateCatalog();
writeFileSync(resolve(root, "src/design/catalog.generated.json"), JSON.stringify(data)+"\n");
console.log(`Generated catalogue: ${data.length} valid assets`);
