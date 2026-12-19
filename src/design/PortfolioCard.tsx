import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CoverImage } from "./components";
import { useLocale } from "./locale";
import { portfolioCover, type PortfolioGroup } from "./portfolio";

export function PortfolioCard({ group, eager = false }: { group: PortfolioGroup; eager?: boolean }) {
  const { t } = useLocale();
  return <Link to={`/work/${group.slug}`} className="portfolio-card">
    <div className="portfolio-cover"><CoverImage src={portfolioCover(group)} fallback={group.cover} alt={t(group.ar,group.en)} eager={eager}/><span className="portfolio-image-count">{group.count} {t("صورة","images")}</span></div>
    <div className="portfolio-card-copy"><div><span>{group.category === "reference" ? t("مجموعة مرجعية","Reference collection") : group.category === "brand" ? t("الهوية البصرية","Brand visuals") : t("تصميم تجاري","Retail design")}</span><h3>{t(group.ar,group.en)}</h3></div><ArrowUpRight size={25} strokeWidth={1.5}/></div>
    <p>{t(group.descriptionAr,group.descriptionEn)}</p>
  </Link>;
}
