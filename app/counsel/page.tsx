import { CounselTeam } from "@/components/counsel-team";

export const dynamic = "force-dynamic";
export const metadata = { title: "Our Counsel" };

export default function CounselDirectory() {
  return <section className="section"><div className="wrap">
    <div className="section-heading"><h1 className="counsel-directory-title">Meet our counsel</h1></div>
    <CounselTeam />
  </div></section>;
}
