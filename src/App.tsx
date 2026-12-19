import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, useSearchParams } from "react-router-dom";
import { LocaleProvider, useLocale } from "@/design/locale";
import { ErrorBoundary } from "@/design/ErrorBoundary";
import { ScrollToTop } from "@/components/scroll-to-top";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import OurTeam from "./pages/OurTeam";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
const Gallery = lazy(() => import("./pages/Gallery"));
const Work = lazy(() => import("./pages/Work"));
const WorkDetail = lazy(() => import("./pages/WorkDetail"));
const Project = lazy(() => import("./pages/Project"));
function Loading() { const { t } = useLocale(); return <div role="status" className="route-loading">{t("جارٍ التحميل…", "Loading…")}</div>; }
function LibraryRedirect() {
  const [params] = useSearchParams();
  const category = params.get("category") ?? "";
  const target = category === "wood" || category === "marble" ? `materials&group=${category}` : category === "projects" || category === "retail" ? category : "designs";
  return <Navigate replace to={`/gallery?collection=${target}`}/>;
}
export default function App() {
  return <LocaleProvider><BrowserRouter><ErrorBoundary><ScrollToTop/><Suspense fallback={<Loading/>}><Routes>
    <Route path="/" element={<Index/>}/>
    <Route path="/work" element={<Work/>}/>
    <Route path="/work/:slug" element={<WorkDetail/>}/>
    <Route path="/portfolio" element={<Navigate to="/work" replace/>}/>
    <Route path="/gallery" element={<Gallery/>}/>
    <Route path="/library" element={<LibraryRedirect/>}/>
    <Route path="/designs" element={<Navigate to="/gallery?collection=designs" replace/>}/>
    <Route path="/materials" element={<Navigate to="/gallery?collection=materials" replace/>}/>
    <Route path="/models" element={<Navigate to="/gallery?collection=models" replace/>}/>
    <Route path="/project/:id" element={<Project/>}/>
    <Route path="/services" element={<Services/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/our-team" element={<OurTeam/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/privacy" element={<Privacy/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></Suspense></ErrorBoundary></BrowserRouter></LocaleProvider>;
}
