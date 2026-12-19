import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Page, CallToAction } from "@/design/components";
import { useLocale } from "@/design/locale";
import { PortfolioCard } from "@/design/PortfolioCard";
import { workGroups, referenceGroups } from "@/design/portfolio";

export default function Work() {
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const filter = params.get("category") || "all";
  const filters = [{id:"all", ar:"كل الأعمال",en:"All work"},{id:"retail",ar:"التصميم التجاري",en:"Retail design"},{id:"brand",ar:"الهوية البصرية",en:"Brand visuals"}];
  const selected = filters.some(f=>f.id===filter) ? filter : "all";
  return <Page title={t("معرض الأعمال","Selected work")}>
    <section className="shell work-heading"><div><p className="eyebrow">{t("ALAZAB DESIGN","ALAZAB DESIGN")}</p><h1>{t("معرض الأعمال.","Selected work.")}</h1></div><p>{t("استكشف مجموعات التصميم بحسب المشروع وطبيعة المساحة، من الهوية والواجهات إلى التصميم الداخلي وتجهيزات البيع.","Explore design collections by project and space, from brand and storefront studies to interiors and retail fixtures.")}</p></section>
    <section className="shell work-section"><nav className="work-filters" aria-label={t("تصنيف الأعمال","Work categories")}>{filters.map(f=><button key={f.id} type="button" aria-pressed={selected===f.id} className={selected===f.id?"active":""} onClick={()=>setParams(f.id==="all"?{}:{category:f.id},{replace:true})}>{t(f.ar,f.en)}</button>)}</nav>
      <div className="work-grid">{workGroups.filter(g=>selected==="all"||g.category===selected).map((g,i)=><PortfolioCard group={g} key={g.slug} eager={i<2}/>)}</div>
      <p className="work-note">{t("المجموعات تعرض مواد التصميم الموجودة بالأرشيف؛ لا يُستدل منها على حالة التنفيذ أو تاريخ التسليم.","Collections present design material from the archive; they do not establish construction status or delivery dates.")}</p>
    </section>
    <section className="reference-band"><div className="shell section-block"><div className="section-heading"><div><p className="eyebrow">{t("الأرشيف المرئي","Visual archive")}</p><h2>{t("المجموعات المرجعية","Reference collections")}</h2></div><Link to="/gallery" className="text-link">{t("مكتبة الأصول كاملة","Full asset library")}<ArrowUpRight size={19}/></Link></div><div className="work-grid reference-grid">{referenceGroups.map(g=><PortfolioCard group={g} key={g.slug}/>)}</div></div></section>
    <CallToAction/>
  </Page>;
}
