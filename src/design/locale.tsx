import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Locale = "ar" | "en";
type LocaleContextValue = { locale: Locale; toggle: () => void; t: (ar: string, en: string) => string };
const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    try { return localStorage.getItem("alazab-design-language") === "en" ? "en" : "ar"; }
    catch { return "ar"; }
  });
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("alazab-design-language", locale); } catch { /* private browsing */ }
  }, [locale]);
  return <LocaleContext.Provider value={{ locale, toggle: () => setLocale(l => l === "ar" ? "en" : "ar"), t: (ar, en) => locale === "ar" ? ar : en }}>{children}</LocaleContext.Provider>;
}
export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("LocaleProvider missing");
  return value;
}
