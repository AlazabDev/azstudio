import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, Mail, Copy, Check } from "lucide-react";
import { Page, PageHeading } from "@/design/components";
import { useLocale } from "@/design/locale";
import { SITE, SERVICES } from "@/design/site";

export default function Contact() {
  const { t, locale } = useLocale();
  const [params] = useSearchParams();
  const reference = (params.get("reference") || "").slice(0,140);
  const requested = params.get("service") || "";
  const [service, setService] = useState(SERVICES.some(s => s.id===requested) ? requested : "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const selected = SERVICES.find(s=>s.id===service);
    const body = [
      "ALAZAB Design — Project enquiry",
      `Name: ${name.trim()}`, `Email: ${email.trim()}`, `Phone: ${phone.trim() || "—"}`, `Location: ${location.trim() || "—"}`,
      `Service: ${selected?.en || "General enquiry"}`, reference ? `Design reference: ${reference}` : "", "", message.trim(),
    ].filter((line, i)=>line!==""||i>6).join("\n");
    setDraft(body); setCopied(false); setCopyError(false);
    const subject = encodeURIComponent(`ALAZAB Design enquiry — ${selected?.en || "General"}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }
  async function copyDraft() {
    try { await navigator.clipboard.writeText(draft); setCopied(true); setCopyError(false); }
    catch { setCopyError(true); }
  }
  return <Page title={t("ابدأ مشروعك","Start a project")}><PageHeading kicker={t("تواصل معنا","Contact")} title={t("أخبرنا عن مشروعك.", "Tell us about your project.")} description={t("شاركنا فكرة المشروع، ونوع التصميم المطلوب، وموقعه، لنتمكن من مناقشة نطاق العمل.", "Tell us about your idea, required design service and location so we can discuss an appropriate scope.")}/>
    <section className="shell contact-grid section-block no-top"><aside className="contact-aside"><h2>{t("تواصل مع فريق العزب", "Contact ALAZAB")}</h2><a href={`mailto:${SITE.email}`} dir="ltr"><Mail size={21}/> {SITE.email}</a><a href={SITE.corporateUrl} target="_blank" rel="noreferrer">alazab.com <ArrowUpRight size={18}/></a><p>{t("النموذج يجهّز رسالة بريد إلكتروني يمكنك مراجعتها وإرسالها من تطبيق البريد على جهازك. لا يتم إرسال بياناتك إلى قاعدة بيانات من هذه الصفحة.", "The form prepares an email draft for you to review and send from your email application. This page does not submit your information to a database.")}</p></aside>
      <form className="enquiry-form" onSubmit={handleSubmit}>
        {reference&&<div className="reference-note">{t("مرجع التصميم", "Design reference")}: <strong dir="ltr">{reference}</strong></div>}
        <div className="form-row"><label>{t("الاسم الكامل *","Full name *")}<input autoComplete="name" required maxLength={120} value={name} onChange={e=>setName(e.target.value)}/></label><label>{t("البريد الإلكتروني *","Email *")}<input type="email" autoComplete="email" required maxLength={160} value={email} onChange={e=>setEmail(e.target.value)}/></label></div>
        <div className="form-row"><label>{t("رقم الهاتف","Phone")}<input type="tel" autoComplete="tel" maxLength={35} value={phone} onChange={e=>setPhone(e.target.value)}/></label><label>{t("موقع المشروع","Project location")}<input autoComplete="address-level2" maxLength={160} value={location} onChange={e=>setLocation(e.target.value)}/></label></div>
        <label>{t("الخدمة المطلوبة *","Required service *")}<select required value={service} onChange={e=>setService(e.target.value)}><option value="">{t("اختر الخدمة","Select a service")}</option>{SERVICES.map(s=><option key={s.id} value={s.id}>{locale==="ar"?s.ar:s.en}</option>)}<option value="general">{t("استفسار عام","General enquiry")}</option></select></label>
        <label>{t("تفاصيل المشروع *","Project details *")}<textarea required minLength={10} maxLength={1500} rows={6} value={message} onChange={e=>setMessage(e.target.value)} placeholder={t("المساحة، نوع المشروع، والأفكار التي تريد مناقشتها…","Space, project type and ideas you would like to discuss…")}/></label>
        <button className="btn btn-navy" type="submit">{t("فتح رسالة البريد","Open email draft")}<ArrowUpRight size={19}/></button>
        {draft&&<div className="draft-result" role="status"><strong>{t("تم تجهيز مسودة الرسالة", "Your draft is ready")}</strong><p>{t("لم تُرسل الرسالة تلقائيًا. راجعها في تطبيق البريد وأرسلها، أو انسخ النص.", "Nothing has been sent automatically. Review and send the draft in your email app, or copy the text.")}</p><button type="button" className="text-link" onClick={copyDraft}>{copied?<Check size={17}/>:<Copy size={17}/>} {copied?t("تم النسخ","Copied"):t("نسخ الرسالة","Copy message")}</button>{copyError&&<textarea readOnly value={draft} aria-label={t("مسودة الرسالة للنسخ","Email draft to copy")}/>}</div>}
      </form>
    </section>
  </Page>;
}
