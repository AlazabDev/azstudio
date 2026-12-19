import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = resolve(root, "dist");
const origin = "https://design.alazab.com";
const routes = JSON.parse(readFileSync(resolve(root,"src/design/routes.json"),"utf8"));
const portfolio = JSON.parse(readFileSync(resolve(root,"src/design/portfolio.generated.json"),"utf8"));
const assets = JSON.parse(readFileSync(resolve(root,"src/design/catalog.generated.json"),"utf8"));
const shell = readFileSync(join(dist,"index.html"),"utf8");
const fallback = "/portfolio/abu-auf-retail.jpg";
const escape = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function page({path,title,description,image=fallback,index=true,canonical=path}) {
  const url = new URL(canonical,origin).href;
  const imageUrl = new URL(image,origin).href;
  const fullTitle = title + " | ALAZAB Design";
  let html = shell.replace(/<title>.*?<\/title>/s,`<title>${escape(fullTitle)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/,`<link rel="canonical" href="${escape(url)}" />`);
  for(const [attr,name,value] of [
    ["name","description",description],["name","robots",index?"index, follow":"noindex, follow"],
    ["property","og:title",fullTitle],["property","og:description",description],["property","og:image",imageUrl],["property","og:url",url],
    ["name","twitter:title",fullTitle],["name","twitter:description",description],["name","twitter:image",imageUrl]
  ]) {
    const pattern = new RegExp(`<meta ${attr}="${name}" content="[^"]*"\\s*\\/?>`);
    if(!pattern.test(html)) throw new Error(`Missing metadata tag ${name}`);
    html=html.replace(pattern,()=>`<meta ${attr}="${name}" content="${escape(value)}" />`);
  }
  const dir=path==="/" ? dist : join(dist,path.slice(1));
  mkdirSync(dir,{recursive:true});
  writeFileSync(join(dir,"index.html"),html);
  return html;
}
const canonicalPaths=[];
for(const [path,r] of Object.entries(routes)) {page({path,title:r.ar,description:r.descriptionAr});canonicalPaths.push(path);}
for(const group of portfolio) {
  if(!/^[a-z0-9-]+$/.test(group.slug)) throw new Error("Invalid work slug");
  const image=group.slug==="abu-auf-retail-interiors"?fallback:`/portfolio/${group.slug}.jpg`;
  if(!existsSync(join(dist,image.slice(1)))) throw new Error("Missing portfolio cover "+image);
  const path="/work/"+group.slug;
  page({path,title:group.ar,description:group.descriptionAr,image});canonicalPaths.push(path);
}
// Asset pages and legacy aliases have working direct links but are not
// indexed as thousands of thin reference pages. Every ID comes from the source inventory.
const seen=new Set();
for(const a of assets) {
  for(const name of [a.id,a.name]) {
    if(!/^[a-zA-Z0-9._-]+$/.test(name)||name==="."||name===".."||seen.has(name)) continue;
    seen.add(name);
    page({path:"/project/"+name,title:a.name,description:"مرجع من مكتبة التصميم والخامات ونماذج العزب.",image:a.collection==="models"?fallback:a.url,index:false,canonical:"/project/"+a.id});
  }
}
for(const [path,canonical] of Object.entries({"/portfolio":"/work","/library":"/gallery","/designs":"/gallery","/materials":"/gallery","/models":"/gallery"})) page({path,title:"مكتبة العزب",description:"تصميمات ومراجع العزب.",canonical,index:false});
const notFound=page({path:"/not-found",title:"الصفحة غير موجودة",description:"الصفحة غير موجودة.",index:false});
writeFileSync(join(dist,"404.html"),notFound);
writeFileSync(join(dist,"sitemap.xml"),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+canonicalPaths.map(path=>`  <url><loc>${escape(new URL(path,origin).href)}</loc></url>`).join("\n")+"\n</urlset>\n");
console.log(`Generated metadata for ${canonicalPaths.length} indexable routes and ${seen.size} asset URLs`);
