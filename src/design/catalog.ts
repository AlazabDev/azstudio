import generated from "./catalog.generated.json";
import { localByName } from "./local-designs";
export type Collection = "designs" | "projects" | "retail" | "materials" | "models";
export type CatalogItem = { id: string; name: string; title: string; collection: Collection; group: string; format: string; url: string; thumbnail?: string; bytes: number };
export const collections: { id: Collection; ar: string; en: string }[] = [
  { id: "designs", ar: "تصميمات داخلية", en: "Design concepts" },
  { id: "projects", ar: "أرشيف المشروعات", en: "Project archive" },
  { id: "retail", ar: "المساحات والتجهيزات", en: "Retail & fixtures" },
  { id: "materials", ar: "الخامات", en: "Materials" },
  { id: "models", ar: "نماذج ثلاثية الأبعاد", en: "3D models" },
];
const toTitle = (name: string) => name.replace(/[_-]/g, " ").replace(/\b[a-z]/g, s => s.toUpperCase());
export const catalog: CatalogItem[] = generated.map(a=>({
  ...a, collection:a.collection as Collection, title:toTitle(a.name),
  thumbnail:a.collection==="designs"?localByName.get(a.name):undefined,
})).sort((a,b)=>Number(Boolean(b.thumbnail))-Number(Boolean(a.thumbnail)));
export const counts = Object.fromEntries(collections.map(c=>[c.id,catalog.filter(a=>a.collection===c.id).length])) as Record<Collection,number>;
export const getItem = (id:string) => catalog.find(a=>a.id===id || a.name===id);
export function imageUrl(item:CatalogItem,width=640):string {
  if(item.collection==="models")return item.url;
  if(item.thumbnail && width<=360)return item.thumbnail;
  return item.url.replace("/image/upload/",`/image/upload/f_auto,q_auto,c_limit,w_${width}/`);
}
