import { Page, PageHeading } from "@/design/components";
import { useLocale } from "@/design/locale";
import { SITE } from "@/design/site";
export default function Privacy() {
  const { t } = useLocale();
  return <Page title={t("الخصوصية", "Privacy")}><PageHeading title={t("الخصوصية", "Privacy")}/><section className="shell prose-section">
    <h2>{t("تفضيلات الموقع", "Site preferences")}</h2><p>{t("يحفظ الموقع اختيار اللغة في التخزين المحلي للمتصفح.", "The site stores your language preference in your browser's local storage.")}</p>
    <h2>{t("طلبات التصميم", "Design enquiries")}</h2><p>{t("يبقى النص الذي تدخله في نموذج التواصل في الصفحة حتى تختار فتح رسالة البريد. لا يخزّن الموقع بيانات النموذج في قاعدة بيانات.", "The text you enter in the enquiry form remains on the page until you choose to open an email draft. The site does not store form entries in a database.")}</p>
    <h2>{t("الصور الخارجية", "External media")}</h2><p>{t("قد تُحمّل صور المكتبة من خدمة Cloudinary، مما ينشئ اتصالًا بين متصفحك وخادم تقديم الصور.", "Library images may be loaded from Cloudinary, creating a connection between your browser and the image delivery server.")}</p>
    <h2>{t("للتواصل", "Contact")}</h2><a href={`mailto:${SITE.email}`}>{SITE.email}</a>
  </section></Page>;
}
