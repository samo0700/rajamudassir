import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { counselPortraitUrl, getCounselMembers } from "@/lib/counsel-members";

export async function CounselTeam({ officePhone = "" }: { officePhone?: string }) {
  const members = await getCounselMembers();
  if (!members.length) return <p>Counsel profiles are currently unavailable.</p>;
  return <div className="counsel-grid">{members.map((member) =>
    <article className="counsel-card" id={member.id} key={member.id}>
      {member.portrait_path && <div className="counsel-portrait">
        <Image src={counselPortraitUrl(member.portrait_path)} alt={member.name} fill sizes="(max-width: 700px) 100vw, 33vw" unoptimized />
      </div>}
      <span className="counsel-role">{member.designation}</span>
      <h3>{member.name}</h3>
      <p className="counsel-practice">{member.practice_area}</p>
      <Link className="text-link" href={`/consultation?service=${encodeURIComponent(member.practice_area)}`}>Request consultation <ArrowUpRight size={15} /></Link>
      {officePhone && <a className="counsel-phone" href={`tel:${officePhone}`}><Phone size={14} /> {officePhone}</a>}
    </article>
  )}</div>;
}
