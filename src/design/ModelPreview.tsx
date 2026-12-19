import { useEffect, useRef, useState } from "react";
import { Box, RotateCw } from "lucide-react";
import { useLocale } from "./locale";

type Status = "idle" | "loading" | "ready" | "error";

/** GLB preview is opt-in; neither the viewer bundle nor the model loads before the click. */
export function ModelPreview({ url, title }: { url:string; title:string }) {
  const { t } = useLocale();
  const mount = useRef<HTMLDivElement>(null);
  const [attempt,setAttempt] = useState(0);
  const [status,setStatus] = useState<Status>("idle");

  useEffect(()=>{
    if (!attempt) return;
    let cancelled=false;
    let failed=false;
    let element: HTMLElement | undefined;
    const host=mount.current;
    if (!host) return;
    const fail=()=>{ failed=true; if(!cancelled) {setStatus("error"); element?.remove();} if(timer)clearTimeout(timer); };
    const loaded=()=>{if(!cancelled&&!failed)setStatus("ready");if(timer)clearTimeout(timer);};
    setStatus("loading");
    const timer=setTimeout(fail,45000);
    const globalConfig=window as unknown as { ModelViewerElement?: Record<string,unknown> };
    globalConfig.ModelViewerElement={...globalConfig.ModelViewerElement,
      dracoDecoderLocation:"/decoders/draco/",
      ktx2TranscoderLocation:"/decoders/basis/",
      meshoptDecoderLocation:"/decoders/meshopt_decoder.js"
    };
    import("@google/model-viewer").then(()=>{
      if(cancelled||failed) return;
      element=document.createElement("model-viewer");
      element.setAttribute("alt",title);
      element.setAttribute("camera-controls","");
      element.setAttribute("touch-action","pan-y");
      element.setAttribute("interaction-prompt","none");
      element.setAttribute("loading","eager");
      element.setAttribute("reveal","auto");
      element.addEventListener("load",loaded);
      element.addEventListener("error",fail);
      host.appendChild(element);
      element.setAttribute("src",url);
    }).catch(fail);
    return ()=>{cancelled=true;if(timer)clearTimeout(timer);element?.removeEventListener("load",loaded);element?.removeEventListener("error",fail);element?.remove();};
  },[attempt,url,title]);

  return <section className="glb-preview" aria-label={t("معاينة النموذج","Model preview")}>
    <div ref={mount} className={status==="idle"||status==="error"?"glb-canvas glb-hidden":"glb-canvas"}/>
    {status==="idle"&&<div className="glb-placeholder"><Box size={70} strokeWidth={1.2}/><h2>GLB</h2><button className="btn btn-navy" type="button" onClick={()=>setAttempt(n=>n+1)}>{t("معاينة ثلاثية الأبعاد","Preview 3D model")}</button><p>{t("تدوير وتكبير النموذج حسب دعم المتصفح.","Rotate and zoom the model in a supported browser.")}</p></div>}
    {status==="loading"&&<p className="glb-status" role="status">{t("جارٍ تحميل النموذج…","Loading model…")}</p>}
    {status==="error"&&<div className="glb-placeholder" role="status"><Box size={55}/><h2>{t("تعذرت المعاينة","Preview unavailable")}</h2><p>{t("يمكنك فتح الملف الأصلي أو إعادة المحاولة.","Open the original model or try again.")}</p><button className="btn btn-navy" type="button" onClick={()=>setAttempt(n=>n+1)}><RotateCw size={16}/>{t("إعادة المحاولة","Try again")}</button></div>}
    {status==="ready"&&<p className="glb-status">{t("اسحب لتدوير النموذج، واستخدم التكبير للتحقق من التفاصيل.","Drag to rotate and zoom to inspect details.")}</p>}
  </section>;
}
