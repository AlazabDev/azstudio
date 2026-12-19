import { Component, type ReactNode } from "react";
import { useLocale } from "./locale";

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function ErrorBoundary({ children }: { children: ReactNode }) {
  const { t } = useLocale();
  return <Boundary fallback={<main className="shell section-block" role="alert">
    <h1>{t("تعذر تحميل الصفحة","This page could not be loaded")}</h1>
    <p>{t("حاول إعادة التحميل أو العودة إلى الصفحة الرئيسية.","Reload the page or return to the homepage.")}</p>
    <div className="detail-actions"><button className="btn btn-navy" onClick={()=>window.location.reload()}>{t("إعادة التحميل","Reload")}</button><a className="text-link" href="/">{t("الرئيسية","Home")}</a></div>
  </main>}>{children}</Boundary>;
}
