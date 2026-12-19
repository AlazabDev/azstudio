import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Page, PageHeading, CallToAction, CoverImage } from "@/design/components";
import { useLocale } from "@/design/locale";
import { localByName } from "@/design/local-designs";
export default function About() {
  const { t } = useLocale();
  return <Page title={t("عن العزب", "About")}><PageHeading kicker="ALAZAB Design" title={t("التصميم بعين تُدرك التنفيذ.", "Design with execution in mind.")} description={t("العزب للتصميم المعماري والداخلي، نربط بين الرؤية الجمالية والاحتياجات العملية للمشروع.", "ALAZAB Design connects architectural and interior ideas with the practical requirements of a project.")}/>
    <section className="shell about-grid section-block no-top"><CoverImage src={localByName.get("designs_404")!} alt={t("تفاصيل تصميم داخلي", "Interior design study")}/><div><h2>{t("منهجنا", "Our approach")}</h2><p>{t("نبدأ بفهم المكان وطبيعة استخدامه وأهداف العميل. ثم نطوّر تصورًا تصميميًا واضحًا، وندرس الخامات والإضاءة والتفاصيل بما يساعد على اتخاذ قرارات مدروسة قبل التنفيذ.", "We begin by understanding the space, its intended use and the client's objectives. We develop a clear concept, study materials, lighting and details, and support informed decisions before execution.")}</p><p>{t("نعمل على تنسيق عناصر التصميم المعماري والداخلي والتجاري ضمن نطاق متفق عليه، مع التركيز على وضوح التواصل وجودة المستندات التصميمية.", "We coordinate architectural, interior and commercial design elements within an agreed scope, focusing on communication and the quality of design documentation.")}</p><Link className="text-link" to="/our-team">{t("تعرّف على الفريق", "Meet the team")}<ArrowUpRight size={18}/></Link></div></section><CallToAction/></Page>;
}
