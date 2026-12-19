import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Box, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Page, PageHeading, CoverImage } from "@/design/components";
import { useLocale } from "@/design/locale";
import { catalog, collections, counts, imageUrl, type Collection, type CatalogItem } from "@/design/catalog";

const PAGE_SIZE = 24;
const groupLabel = (group: string, ar: boolean) => ({
  "modern": ar ? "تصميمات حديثة" : "Modern designs",
  "projects": ar ? "مشروعات" : "Projects",
  "spamakers": "Spa Makers", "abuauf": "Abu Auf", "shelves": ar ? "وحدات عرض" : "Display shelving",
  "materials": ar ? "خامات" : "Materials", "wood-a": ar ? "خشب · مجموعة A" : "Wood · A",
  "wood-s": ar ? "خشب · مجموعة S" : "Wood · S", "marble": ar ? "رخام" : "Marble",
  "marble-a": ar ? "رخام · مجموعة A" : "Marble · A", "wood": ar ? "كل الأخشاب" : "All wood",
}[group] ?? group);
function AssetCard({ asset }: { asset: CatalogItem }) {
  const { t, locale } = useLocale();
  return <Link className="asset-card" to={`/project/${asset.id}`}>
    {asset.collection === "models" ? <div className="model-image"><Box size={58} strokeWidth={1.2}/><span>{asset.format.toUpperCase()}</span></div> :
      <CoverImage src={imageUrl(asset, 360)} fallback={asset.thumbnail ?? asset.url} alt={asset.title}/>}
    <div className="asset-caption"><div><span>{groupLabel(asset.group, locale === "ar")}</span><h2>{asset.title}</h2></div><ArrowUpRight aria-hidden="true" size={19}/></div>
  </Link>;
}

export default function Gallery() {
  const { t, locale } = useLocale();
  const [params, setParams] = useSearchParams();
  const selected = collections.some(c => c.id === params.get("collection")) ? params.get("collection") as Collection : "designs";
  const q = params.get("q") ?? "";
  const group = params.get("group") ?? "";
  const groups = useMemo(() => {
    const values = new Set(catalog.filter(a => a.collection === selected).map(a => a.group));
    if (selected === "materials" && [...values].some(g=>g.startsWith("wood-"))) values.add("wood");
    return [...values].sort();
  }, [selected]);
  const filtered = useMemo(() => catalog.filter(a => a.collection === selected && (!group || a.group === group || a.group.startsWith(group + "-")) && (!q.trim() || `${a.title} ${a.name} ${a.group}`.toLowerCase().includes(q.trim().toLowerCase()))), [selected, q, group]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const parsedPage = Number(params.get("page") ?? 1);
  const page = Number.isInteger(parsedPage) ? Math.max(1, Math.min(totalPages, parsedPage)) : 1;
  function update(values: Record<string, string>, reset = true) {
    const next = new URLSearchParams(params);
    if (reset) next.delete("page");
    Object.entries(values).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key));
    setParams(next, { replace: reset });
    if (!reset) document.getElementById("gallery-results")?.scrollIntoView({ behavior: "auto", block: "start" });
  }
  return <Page title={t("مكتبة التصميم", "Design library")}><PageHeading kicker={t("مكتبة العزب", "ALAZAB library")} title={t("استكشف عالم التصميم.", "Explore the design library.")} description={t("تصفّح التصميمات والخامات والأرشيف المرئي والنماذج من مكتبة أصول العزب. الصور مرجع تصميمي ولا تمثل جميعها مشروعات منفذة.", "Browse the ALAZAB visual archive, design references, materials and models. Reference images are not presented as completed projects.")}/>
    <section className="shell gallery-section">
      <div className="collection-tabs" aria-label={t("مجموعات المكتبة", "Library collections")}>{collections.map(c => <button type="button" key={c.id} className={selected === c.id ? "collection-tab selected" : "collection-tab"} aria-pressed={selected === c.id} onClick={() => update({collection:c.id,group:"",q:""})}>{locale==="ar"?c.ar:c.en}<span>{counts[c.id]}</span></button>)}</div>
      <div className="gallery-tools" id="gallery-results"><label className="search-box"><Search size={19}/><input value={q} onChange={e=>update({q:e.target.value})} placeholder={t("ابحث في المجموعة…", "Search this collection…")} aria-label={t("البحث", "Search")}/></label>{groups.length > 1 && <select aria-label={t("المجموعة الفرعية", "Subcollection")} value={group} onChange={e=>update({group:e.target.value})}><option value="">{t("كل المجموعات", "All subcollections")}</option>{groups.map(g=><option key={g} value={g}>{groupLabel(g, locale==="ar")}</option>)}</select>}<p className="results-count" role="status">{filtered.length} {t("عنصر", filtered.length===1?"item":"items")}</p></div>
      {filtered.length ? <div className={`asset-grid ${selected==="materials"?"material-grid":""}`}>{filtered.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE).map(a => <AssetCard key={a.id} asset={a}/>)}</div> : <div className="empty-state"><h2>{t("لا توجد نتائج", "No results")}</h2><p>{t("جرّب عبارة بحث مختلفة.", "Try a different search.")}</p><button type="button" className="btn btn-navy" onClick={()=>update({q:"",group:""})}>{t("مسح البحث", "Clear search")}</button></div>}
      {totalPages>1 && <nav aria-label={t("صفحات النتائج", "Result pages")} className="pagination"><button type="button" disabled={page===1} onClick={()=>update({page:String(page-1)},false)}>{locale==="ar"?<ChevronRight size={18}/>:<ChevronLeft size={18}/>} {t("السابق", "Previous")}</button><span>{page} / {totalPages}</span><button type="button" disabled={page===totalPages} onClick={()=>update({page:String(page+1)},false)}>{t("التالي", "Next")} {locale==="ar"?<ChevronLeft size={18}/>:<ChevronRight size={18}/>}</button></nav>}
    </section>
  </Page>;
}
