import { Page, PageHeading, CallToAction } from "@/design/components";
import { useLocale } from "@/design/locale";
import photo1 from "@/assets/team/team-1.jpg";
import photo2 from "@/assets/team/team-2.jpg";
import photo3 from "@/assets/team/team-3.jpg";
import photo4 from "@/assets/team/team-4.jpg";
const team = [
  { name: "Mohamed Azab", ar: "محمد عزب", role: "Founder and Chief Executive Officer (CEO)", roleAr: "المؤسس والرئيس التنفيذي", image: photo1 },
  { name: "Magdy Azab", ar: "مجدي عزب", role: "Project Manager and Chief Operating Officer (COO)", roleAr: "مدير المشروعات والرئيس التنفيذي للعمليات", image: photo2 },
  { name: "Amr Hassan", ar: "عمرو حسن", role: "Design Manager", roleAr: "مدير التصميم", image: photo3 },
  { name: "Reem Mostafa", ar: "ريم مصطفى", role: "Designer", roleAr: "مصممة", image: photo4 },
];
export default function OurTeam() {
  const { t, locale } = useLocale();
  return <Page title={t("فريق العمل", "Our team")}><PageHeading kicker={t("فريق العزب", "ALAZAB team")} title={t("أشخاص وراء كل فكرة.", "People behind every idea.")}/><section className="shell team-grid section-block no-top">{team.map(m => <article key={m.name} className="team-card"><img src={m.image} alt={locale==="ar"?m.ar:m.name} loading="lazy"/><div><h2>{locale==="ar"?m.ar:m.name}</h2><p>{locale==="ar"?m.roleAr:m.role}</p></div></article>)}</section><CallToAction/></Page>;
}
