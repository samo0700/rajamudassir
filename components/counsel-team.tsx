import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { counselPortraitUrl, getCounselMembers } from "@/lib/counsel-members";

export async function CounselTeam({ officePhone }: { officePhone?: string }) {
  const members = await getCounselMembers();
  if (!members.length) return <p>Counsel profiles are currently unavailable.</p>;
  return <div className="counsel-grid counsel-profiles">{members.map((member) => (
    <article className="counsel-card counsel-profile" id={member.id} key={member.id}>
      <Link className="counsel-profile-summary" href={"/counsel/" + encodeURIComponent(member.id)}>
        {member.portrait_path && <div className="counsel-portrait"><Image src={counselPortraitUrl(member.portrait_path)} alt="" fill sizes="(max-width: 700px) 104px, 33vw" unoptimized /></div>}
        <div className="counsel-profile-intro">
          <span className="counsel-role">{member.designation}</span>
          <h3>{member.name}</h3>
          <p className="counsel-practice">{member.practice_area}</p>
          <span className="counsel-profile-action">View profile <ArrowUpRight size={15} aria-hidden="true" /></span>
        </div>
      </Link>
      {officePhone && <a className="counsel-phone" href={"tel:" + officePhone}>Main office: {officePhone}</a>}
    </article>
  ))}</div>;
}
