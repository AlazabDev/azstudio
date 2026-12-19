import { Link } from "react-router-dom";
import { ArrowUpRight, Building2, Sofa, Store, Box, Ruler, Layers3 } from "lucide-react";
import { Page, CoverImage, CallToAction } from "@/design/components";
import { useLocale } from "@/design/locale";
import { SERVICES } from "@/design/site";
import { featuredNames, localByName } from "@/design/local-designs";

const icons = [Building2, Sofa, Store, Box, Ruler, Layers3];
const featuredMaterials = [
  { id:"f368480d8b671a6025c2874e8d0bc18e", name:"Alcazar Beige", url:"https://res.cloudinary.com/dxtrf2azn/image/upload/v1797581395/alcazar-beige_yelbyn.jpg" },
  { id:"fea4f53eda03a84462cd4e4537987b87", name:"AZW 101", url:"https://res.cloudinary.com/dxtrf2azn/image/upload/v1774578227/azw-101_gumcg3.jpg" },
];

export default function Index() {
  const { t, locale } = useLocale();
  return <Page title={t("الرئيسية", "Architecture & Interior Design")}>
    <section className="home-hero shell">
      <div className="hero-copy">
        <span className="eyebrow">{t("العزب للتصميم المعماري والداخلي", "ALAZAB · Architecture & interiors")}</span>
        <h1>{t("نصمّم المساحات.", "Spaces designed")}<br/><em>{t("نصنع الفارق.", "around you.")}</em></h1>
        <p>{t("من الفكرة الأولى إلى أدق التفاصيل؛ تصميم معماري وداخلي يوازن بين الجمال والوظيفة وقابلية التنفيذ.", "From the first sketch to the smallest detail, architecture and interiors that balance aesthetics, function and buildability.")}</p>
        <div className="hero-actions"><Link className="btn btn-navy" to="/gallery">{t("استكشف التصميمات", "Explore designs")}<ArrowUpRight size={19}/></Link><Link className="text-link" to="/contact">{t("ابدأ مشروعك", "Start your project")}<ArrowUpRight size={18}/></Link></div>
      </div>
      <div className="hero-visual"><img src="/hero-poster.jpg" alt={t("تفاصيل معمارية معاصرة", "Contemporary architectural forms")} fetchPriority="high"/><div className="hero-caption"><span>{t("مرجع معماري", "Architectural reference")}</span></div></div>
    </section>
    <section className="shell section-block">
      <div className="section-heading"><div><p className="eyebrow">{t("مكتبة التصميم", "Design library")}</p><h2>{t("أفكار ملهمة لمساحاتك", "Ideas for your space")}</h2></div><Link to="/gallery?collection=designs" className="text-link">{t("كل التصميمات", "View all designs")}<ArrowUpRight size={19}/></Link></div>
      <div className="feature-grid">{featuredNames.map((name, index) => <Link key={name} to={`/project/${name}`} className="feature-card">
        <CoverImage src={localByName.get(name)!} alt={t("تصميم داخلي", "Interior design concept")} eager={index < 3}/>
        <div><span>{t("تصميم داخلي", "Interior concept")}</span><ArrowUpRight size={19}/></div>
      </Link>)}</div>
    </section>
    <section className="services-band"><div className="shell section-block"><div className="section-heading"><div><p className="eyebrow">{t("خدماتنا", "Our services")}</p><h2>{t("رؤية متكاملة للتصميم", "An integrated approach")}</h2></div><Link to="/services" className="text-link">{t("جميع الخدمات", "All services")}<ArrowUpRight size={18}/></Link></div>
    <div className="services-grid">{SERVICES.map((s, i) => { const Icon = icons[i]; return <Link to={`/contact?service=${s.id}`} className="service-card" key={s.id}><Icon size={30}/><h3>{locale === "ar" ? s.ar : s.en}</h3><p>{locale === "ar" ? s.arDesc : s.enDesc}</p><ArrowUpRight className="service-arrow" size={19}/></Link>; })}</div></div></section>
    <section className="shell section-block library-banner"><div><p className="eyebrow">{t("المواد والتفاصيل", "Material & detail")}</p><h2>{t("الخامات جزء من الفكرة.", "Materials are part of the idea.")}</h2><p>{t("تصفّح مكتبة الخامات ونماذج التصميم لاستكشاف الخيارات التي يمكن دراستها لمشروعك.", "Explore the material and model libraries to discover options for your design brief.")}</p><Link className="btn btn-navy" to="/gallery?collection=materials">{t("استكشف الخامات", "Explore materials")}<ArrowUpRight size={18}/></Link></div><div className="material-preview">{featuredMaterials.map(material=><Link key={material.id} className="material-sample" to={`/project/${material.id}`}><CoverImage src={material.url.replace("/image/upload/","/image/upload/f_auto,q_auto,c_limit,w_600/")} fallback={material.url} alt={material.name}/><div>{material.name}<ArrowUpRight size={18}/></div></Link>)}</div></section>
    <CallToAction/>
  </Page>;
}
