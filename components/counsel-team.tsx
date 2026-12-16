import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Phone } from "lucide-react";
import { counselPortraitUrl, getCounselMembers } from "@/lib/counsel-members";

export async function CounselTeam({ officePhone = "" }: { officePhone?: string }) {
  const members = await getCounselMembers();
  if (!members.length) return <p>Counsel profiles are currently unavailable.</p>;

  return <div className="counsel-grid counsel-profiles">{members.map((member) => (
    <details className="counsel-card counsel-profile" id={member.id} key={member.id}>
      <summary className="counsel-profile-summary">
        {member.portrait_path && <div className="counsel-portrait">
          <Image src={counselPortraitUrl(member.portrait_path)} alt="" fill sizes="(max-width: 700px) 96px, 33vw" unoptimized />
        </div>}
        <div className="counsel-profile-intro">
          <span className="counsel-role">{member.designation}</span>
          <h3>{member.name}</h3>
          <p className="counsel-practice">{member.practice_area}</p>
          <span className="counsel-profile-action">View profile <ChevronDown size={15} aria-hidden="true" /></span>
        </div>
      </summary>
      <div className="counsel-profile-details">
        <dl>
          <dt>Expertise</dt><dd>{member.practice_area}</dd>
          {member.qualifications && <><dt>Qualifications</dt><dd>{member.qualifications}</dd></>}
        </dl>
        <Link className="text-link" href={`/consultation?service=${encodeURIComponent(member.practice_area)}`}>Request consultation <ArrowUpRight size={15} /></Link>
        {officePhone && <a className="counsel-phone" href={`tel:${officePhone}`}><Phone size={14} /> {officePhone}</a>}
      </div>
    </details>
  ))}</div>;
}
