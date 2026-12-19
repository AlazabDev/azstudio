import { portfolio, portfolioCover } from "./portfolio";
import { SITE } from "./site";
import routeDefinitions from "./routes.json";

export const defaultDescription = { ar: "العزب للتصميم المعماري والداخلي. معرض الأعمال والتصميمات والخامات والنماذج ثلاثية الأبعاد.", en: "ALAZAB architecture and interiors. Explore selected work, design references, materials and 3D models." };
export const defaultImage = "/portfolio/abu-auf-retail.jpg";
const pages: Record<string, {ar:string; en:string; descriptionAr:string; descriptionEn:string}> = routeDefinitions;
export function routeSeo(pathname: string, locale: "ar"|"en", title?: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const group = portfolio.find(g => path === "/work/" + g.slug);
  const page = pages[path];
  const ar = locale === "ar";
  const canonical = new URL(path, SITE.url).href;
  return {
    title: `${title ?? (group ? (ar ? group.ar : group.en) : page ? (ar ? page.ar : page.en) : ar ? "مرجع تصميم" : "Design reference")} | ALAZAB Design`,
    description: group ? (ar ? group.descriptionAr : group.descriptionEn) : page ? (ar ? page.descriptionAr : page.descriptionEn) : defaultDescription[locale],
    image: new URL(group ? portfolioCover(group) : defaultImage, SITE.url).href,
    canonical,
    robots: page || group ? "index, follow" : "noindex, follow",
  };
}
