import { Link } from "react-router-dom";
import { Page, PageHeading } from "@/design/components";
import { useLocale } from "@/design/locale";
export default function NotFound() {
  const { t } = useLocale();
  return <Page title={t("الصفحة غير موجودة", "Page not found")}><PageHeading title={t("الصفحة غير موجودة.", "Page not found.")} description={t("يمكنك العودة إلى معرض التصميمات.", "You can return to the design library.")}/><section className="shell section-block no-top"><Link to="/gallery" className="btn btn-navy">{t("عرض التصميمات", "Explore designs")}</Link></section></Page>;
}
