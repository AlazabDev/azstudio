import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Box, Maximize2, X } from "lucide-react";
import { Page, CoverImage } from "@/design/components";
import { useLocale } from "@/design/locale";
import { catalog, collections, getItem, imageUrl } from "@/design/catalog";
import NotFound from "./NotFound";
import { ModelPreview } from "@/design/ModelPreview";

export default function Project() {
  const { id } = useParams<{id:string}>();
  const { t, locale } = useLocale();
  const zoomRef = useRef<HTMLDialogElement>(null);
  const asset = id ? getItem(id) : undefined;
  if (!asset) return <NotFound/>;
  const collection = collections.find(c=>c.id===asset.collection)!;
  const title = asset.collection==="designs" ? t("مرجع تصميم داخلي", "Interior design reference") : asset.title;
  const related = catalog.filter(a=>a.collection===asset.collection&&a.group===asset.group&&a.id!==asset.id).slice(0,4);
  return <Page title={title}>
    <section className="shell detail-wrap"><nav className="breadcrumbs" aria-label={t("مسار التنقل", "Breadcrumb")}><Link to="/gallery">{t("المعرض", "Gallery")}</Link><span>/</span><Link to={`/gallery?collection=${asset.collection}`}>{locale==="ar"?collection.ar:collection.en}</Link></nav>
      <div className="detail-grid">
        <div className="detail-media">{asset.collection==="models"?(asset.format==="glb"?<ModelPreview key={asset.id} url={asset.url} title={asset.title}/>:<div className="model-image model-detail"><Box size={100} strokeWidth={1}/><span>{asset.format.toUpperCase()}</span></div>):<button type="button" className="detail-image-button" onClick={()=>zoomRef.current?.showModal()} aria-label={t("تكبير الصورة", "Enlarge image")}><CoverImage src={imageUrl(asset,1200)} fallback={asset.thumbnail??asset.url} alt={asset.title} eager/><span className="zoom-chip"><Maximize2 size={19}/>{t("تكبير", "Enlarge")}</span></button>}</div>
        <div className="detail-content"><p className="eyebrow">{locale==="ar"?collection.ar:collection.en}</p><h1>{title}</h1><p className="asset-reference" dir="ltr">{asset.name}</p><p>{asset.collection==="models"?t("ملف نموذج من مكتبة العزب. افتح الملف الأصلي لاستخدامه في تطبيق متوافق مع صيغة الملف.", "A model from the ALAZAB library. Open the original in an application compatible with its file format."):t("عنصر من مكتبة المراجع التصميمية الخاصة بالعزب. يمكن استخدامه عند مناقشة اختيار الأسلوب أو الخامات أو تفاصيل المشروع.", "An item from the ALAZAB design reference library, useful when discussing style, finishes or project details.")}</p>
          <dl className="asset-facts"><div><dt>{t("الصيغة", "Format")}</dt><dd>{asset.format.toUpperCase()}</dd></div><div><dt>{t("الحجم", "File size")}</dt><dd>{(asset.bytes/1024).toFixed(1)} KB</dd></div></dl>
          <div className="detail-actions"><Link className="btn btn-navy" to={`/contact?reference=${encodeURIComponent(asset.name)}`}>{t("ناقش هذا التصميم", "Discuss this reference")}<ArrowUpRight size={19}/></Link><a className="text-link" href={asset.url} target="_blank" rel="noreferrer">{t("فتح الملف الأصلي", "Open original file")}<ArrowUpRight size={18}/></a></div>
        </div>
      </div>
    </section>
    {asset.collection!=="models"&&<dialog ref={zoomRef} className="image-dialog" aria-label={t("معاينة الصورة المكبرة", "Enlarged image preview")} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><button className="dialog-close" type="button" onClick={()=>zoomRef.current?.close()} aria-label={t("إغلاق المعاينة", "Close preview")} autoFocus><X size={23}/></button><CoverImage src={imageUrl(asset,1600)} fallback={asset.thumbnail??asset.url} alt={asset.title}/></dialog>}
    {related.length>0&&<section className="shell section-block"><div className="section-heading"><h2>{t("عناصر ذات صلة", "Related references")}</h2></div><div className="asset-grid">{related.map(a=><Link key={a.id} to={`/project/${a.id}`} className="asset-card">{a.collection==="models"?<div className="model-image"><Box size={55}/><span>{a.format.toUpperCase()}</span></div>:<CoverImage src={imageUrl(a,360)} fallback={a.thumbnail??a.url} alt={a.title}/>}<div className="asset-caption"><h2>{a.title}</h2><ArrowUpRight size={18}/></div></Link>)}</div></section>}
  </Page>;
}
