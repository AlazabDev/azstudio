import { Link } from "react-router-dom";
import { Building2, Sofa, Store, Box, Ruler, Layers3, ArrowUpRight } from "lucide-react";
import { Page, PageHeading, CallToAction } from "@/design/components";
import { useLocale } from "@/design/locale";
import { SERVICES } from "@/design/site";
const icons = [Building2, Sofa, Store, Box, Ruler, Layers3];
export default function Services() {
  const { t, locale } = useLocale();
  return <Page title={t("الخدمات", "Services")}><PageHeading kicker={t("خدمات التصميم", "Design services")} title={t("من الفكرة إلى التفاصيل.", "From concept to detail.")} description={t("نستمع إلى احتياجاتك ونحدد نطاق العمل المناسب لمشروعك.", "We start with your requirements and define a design scope suited to your project.")}/><section className="shell section-block no-top"><div className="services-grid">{SERVICES.map((service, i) => {const Icon=icons[i];return <Link key={service.id} className="service-card" to={`/contact?service=${service.id}`}><Icon size={32}/><h2>{locale==="ar"?service.ar:service.en}</h2><p>{locale==="ar"?service.arDesc:service.enDesc}</p><ArrowUpRight className="service-arrow" size={20}/></Link>})}</div></section><CallToAction/></Page>;
}
