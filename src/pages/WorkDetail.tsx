import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { Page, CoverImage } from "@/design/components";
import { useLocale } from "@/design/locale";
import { portfolio, portfolioCover, type PortfolioGroup } from "@/design/portfolio";
import { catalog, imageUrl } from "@/design/catalog";
import { PortfolioCard } from "@/design/PortfolioCard";
import NotFound from "./NotFound";

const byId = new Map(catalog.map(asset=>[asset.id,asset]));
const PAGE_SIZE=24;
function Detail({ group }: { group: PortfolioGroup }) {
  const { t, locale } = useLocale();
  const [limit,setLimit] = useState(PAGE_SIZE);
  const [active,setActive] = useState<number|null>(null);
  const photos=group.assetIds.flatMap(id=>{const photo=byId.get(id);return photo?[photo]:[];});
  const title=t(group.ar,group.en);
  const current=active===null?undefined:photos[active];
  function step(delta:number){setActive(i=>i===null?null:(i+delta+photos.length)%photos.length);}
  const Prev=locale==="ar"?ArrowRight:ArrowLeft;
  const Next=locale==="ar"?ArrowLeft:ArrowRight;
  return <Page title={title}>
    <section className="shell work-detail-heading"><Link to="/work" className="text-link"><Prev size={17}/>{t("معرض الأعمال","Selected work")}</Link><div className="work-heading detail-heading"><div><p className="eyebrow">{group.category==="reference"?t("مجموعة مرجعية","Reference collection"):t("أرشيف تصميم","Design archive")}</p><h1>{title}</h1></div><div><p>{t(group.descriptionAr,group.descriptionEn)}</p><p className="work-detail-count">{photos.length} {t("صورة","images")}</p></div></div></section>
    <section className="shell"><div className="work-detail-hero"><CoverImage src={portfolioCover(group)} fallback={group.cover} alt={title} eager/></div></section>
    <section className="shell section-block"><div className="section-heading"><h2>{t("استكشف التفاصيل","Explore the details")}</h2><Link to={`/contact?reference=${encodeURIComponent(group.en)}`} className="text-link">{t("ناقش تصميمًا مشابهًا","Discuss a similar design")}<ArrowUpRight size={19}/></Link></div>
      <div className="work-photo-grid">{photos.slice(0,limit).map((p,i)=><button type="button" className="work-photo" key={p.id} onClick={()=>setActive(i)} aria-label={`${t("تكبير الصورة","Enlarge image")} ${i+1}`}><CoverImage src={p.name===group.coverName?portfolioCover(group):imageUrl(p,900)} fallback={p.url} alt={`${title} — ${t("صورة","Image")} ${i+1}`}/><span className="work-photo-zoom"><Maximize2 size={20}/></span></button>)}</div>
      {limit<photos.length&&<div className="work-load"><p>{Math.min(limit,photos.length)} / {photos.length}</p><button type="button" className="btn btn-navy" onClick={()=>setLimit(n=>n+PAGE_SIZE)}>{t("عرض المزيد من الصور","Show more images")}</button></div>}
    </section>
    <Dialog.Root open={active!==null} onOpenChange={open=>{if(!open)setActive(null);}}>
      <Dialog.Portal><Dialog.Overlay className="work-lightbox-overlay"/><Dialog.Content className="work-lightbox" onKeyDown={e=>{if(e.key==="ArrowRight"){e.preventDefault();step(locale==="ar"?-1:1);}if(e.key==="ArrowLeft"){e.preventDefault();step(locale==="ar"?1:-1);}}}>
        <div className="work-lightbox-top"><Dialog.Title>{title}</Dialog.Title><Dialog.Close className="work-lightbox-button" aria-label={t("إغلاق","Close")}><X/></Dialog.Close></div>
        <Dialog.Description className="sr-only">{t("استخدم الأسهم للانتقال بين الصور.","Use the arrow keys to navigate images.")}</Dialog.Description>
        <div className="work-lightbox-image">{current&&<CoverImage key={current.id} src={current.url} alt={title} eager/>}</div>
        <div className="work-lightbox-controls"><button className="work-lightbox-button" type="button" onClick={()=>step(-1)} aria-label={t("السابق","Previous")}><Prev/></button><span dir="ltr">{(active??0)+1} / {photos.length}</span><button className="work-lightbox-button" type="button" onClick={()=>step(1)} aria-label={t("التالي","Next")}><Next/></button>{current&&<a href={current.url} target="_blank" rel="noreferrer">{t("الصورة الأصلية","Original image")}<ArrowUpRight size={16}/></a>}</div>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
    <section className="reference-band"><div className="shell section-block"><div className="section-heading"><h2>{t("اكتشف المزيد","Explore more")}</h2><Link to="/work" className="text-link">{t("كل المجموعات","All collections")}<ArrowUpRight size={19}/></Link></div><div className="work-grid">{portfolio.filter(g=>g.slug!==group.slug&&g.category===group.category).concat(portfolio.filter(g=>g.slug!==group.slug&&g.category!==group.category)).slice(0,2).map(g=><PortfolioCard group={g} key={g.slug}/>)}</div></div></section>
  </Page>;
}
export default function WorkDetail(){const {slug}=useParams();const group=portfolio.find(g=>g.slug===slug);return group?<Detail key={group.slug} group={group}/>:<NotFound/>;}
