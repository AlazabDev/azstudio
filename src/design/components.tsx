import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Globe2, Menu, X, Mail } from "lucide-react";
import { useLocale } from "./locale";
import { SITE } from "./site";
import { portalUrl } from "./portal";
import { routeSeo } from "./seo";

export function CoverImage({ src, fallback, alt, className = "", eager = false }: { src: string; fallback?: string; alt: string; className?: string; eager?: boolean }) {
  const { t } = useLocale();
  const [current, setCurrent] = useState(src);
  const [failed, setFailed] = useState(false);
  useEffect(() => { setCurrent(src); setFailed(false); }, [src]);
  return failed ? <div className={`unavailable-image ${className}`} role="img" aria-label={alt}>{t("الصورة غير متاحة", "Image unavailable")}</div> :
    <img src={current} alt={alt} className={className} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => fallback && current !== fallback ? setCurrent(fallback) : setFailed(true)} />;
}

export function Header() {
  const { t, toggle, locale } = useLocale();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location.pathname, location.search]);
  useEffect(() => {
    if (!open) return;
    const handle = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [open]);
  const links = [
    ["/", t("الرئيسية", "Home")], ["/work", t("أعمالنا", "Work")], ["/gallery", t("المكتبة", "Library")], ["/services", t("خدماتنا", "Services")],
    ["/about", t("عن العزب", "About")], ["/our-team", t("الفريق", "Team")],
  ];
  const menu = links.map(([url, label]) => <NavLink key={url} to={url} end={url === "/"} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>{label}</NavLink>);
  return <header className={portalUrl ? "site-header has-portal" : "site-header"}>
    <div className="shell header-inner">
      <Link to="/" className="brand" aria-label="ALAZAB Design"><img src="/b.png" alt="ALAZAB" width="142" height="71" /><span>DESIGN</span></Link>
      <nav aria-label={t("القائمة الرئيسية", "Main navigation")} className="desktop-nav">{menu}{portalUrl&&<a className="nav-link" href={portalUrl}>{t("بوابة المشروعات","Project portal")}</a>}</nav>
      <div className="nav-actions">
        <button type="button" className="language-btn" onClick={toggle} aria-label={t("Switch to English", "التبديل إلى العربية")}><Globe2 size={17}/><span>{locale === "ar" ? "EN" : "العربية"}</span></button>
        <Link to="/contact" className="btn btn-navy desktop-contact">{t("ابدأ مشروعك", "Start a project")}<ArrowUpRight size={17}/></Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? t("إغلاق القائمة", "Close menu") : t("فتح القائمة", "Open menu")} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
    {open && <nav id="mobile-navigation" className="mobile-nav shell" aria-label={t("القائمة الرئيسية", "Main navigation")}>{menu}{portalUrl&&<a className="nav-link" href={portalUrl}>{t("بوابة المشروعات","Project portal")}</a>}<Link to="/contact" className="btn btn-navy">{t("ابدأ مشروعك", "Start a project")}</Link></nav>}
  </header>;
}

export function Footer() {
  const { t } = useLocale();
  return <footer className="footer">
    <div className="shell footer-main">
      <div><Link to="/" className="footer-brand"><img src="/w.png" alt="ALAZAB" width="180" height="90"/></Link><p>{t("التصميم المعماري والداخلي — من الفكرة إلى التفاصيل.", "Architecture and interior design — from concept to detail.")}</p></div>
      <div><h3>{t("استكشف", "Explore")}</h3><Link to="/work">{t("معرض الأعمال", "Selected work")}</Link><Link to="/gallery">{t("المكتبة", "Library")}</Link><Link to="/services">{t("الخدمات", "Services")}</Link><Link to="/our-team">{t("فريق التصميم", "Design team")}</Link>{portalUrl&&<a href={portalUrl}>{t("بوابة المشروعات الهندسية","Engineering project portal")}<ArrowUpRight size={15}/></a>}</div>
      <div><h3>{t("تواصل معنا", "Contact")}</h3><a href={`mailto:${SITE.email}`} dir="ltr"><Mail size={17}/>{SITE.email}</a><Link to="/contact">{t("طلب تصميم", "Design enquiry")}</Link><a href={SITE.corporateUrl} target="_blank" rel="noreferrer">alazab.com <ArrowUpRight size={15}/></a></div>
    </div>
    <div className="shell footer-bottom"><span>© {new Date().getFullYear()} ALAZAB Design</span><Link to="/privacy">{t("الخصوصية", "Privacy")}</Link></div>
  </footer>;
}
export function Page({ children, title }: { children: ReactNode; title: string }) {
  const { t, locale } = useLocale();
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = routeSeo(pathname, locale, title);
    document.title = meta.title;
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute("href", meta.canonical);
    const values = {"name:description":meta.description,"name:robots":meta.robots,"property:og:title":meta.title,"property:og:description":meta.description,"property:og:url":meta.canonical,"property:og:image":meta.image,"name:twitter:title":meta.title,"name:twitter:description":meta.description,"name:twitter:image":meta.image};
    for (const [key,value] of Object.entries(values)) {
      const [attr,name] = key.split(":")[0] === "property" ? ["property",key.slice(9)] : ["name",key.slice(5)];
      let element = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
      if (!element) { element=document.createElement("meta"); element.setAttribute(attr,name); document.head.append(element); }
      element.content=value;
    }
  }, [title, pathname, locale]);
  return <><a className="skip-link" href="#main-content">{t("انتقل إلى المحتوى", "Skip to content")}</a><Header/><main id="main-content">{children}</main><Footer/></>;
}
export function PageHeading({ kicker, title, description }: { kicker?: string; title: string; description?: string }) {
  return <section className="page-heading shell">{kicker && <div className="eyebrow">{kicker}</div>}<h1>{title}</h1>{description && <p>{description}</p>}</section>;
}
export function CallToAction() {
  const { t } = useLocale();
  return <section className="cta-section"><div className="shell cta-inner"><div><p className="eyebrow">{t("خطوتك القادمة", "Your next step")}</p><h2>{t("لنحوّل فكرتك إلى تصميم.", "Let's turn your idea into a design.")}</h2></div><Link to="/contact" className="btn btn-gold">{t("ناقش مشروعك", "Discuss your project")}<ArrowUpRight size={20}/></Link></div></section>;
}
