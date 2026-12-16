import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { counselPortraitUrl, getCounselMembers } from "@/lib/counsel-members";

export const dynamic = "force-dynamic";

export default async function CounselProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const members = await getCounselMembers();
  const member = members.find((person) => person.id === id);
  if (!member) notFound();
  const qualifications = member.qualifications?.split(/\r?\n/).map((line) => line.trim()).filter(Boolean) ?? [];

  return <section className="section"><div className="wrap counsel-biography-layout">
    <article className="counsel-biography">
      <Link className="text-link" href="/counsel"><ArrowLeft size={15} /> All counsel</Link>
      <header className="counsel-biography-heading">
        <div><p className="eyebrow">{member.designation}</p><h1>{member.name}</h1></div>
        {member.portrait_path && <div className="counsel-biography-photo"><Image src={counselPortraitUrl(member.portrait_path)} alt={member.name} fill sizes="220px" unoptimized /></div>}
      </header>
      <section><h2>Qualifications</h2>{qualifications.length ? <ul>{qualifications.map((item, index) => <li key={index}>{item}</li>)}</ul> : <p>Qualifications have yet to be published.</p>}</section>
      <section><h2>Expertise</h2><p>{member.practice_area}</p></section>
      <Link className="button button-primary" href={"/consultation?service=" + encodeURIComponent(member.practice_area)}>Request a consultation <ArrowUpRight size={16} /></Link>
    </article>
    <nav className="counsel-directory-links" aria-label="Counsel profiles"><h2>Our counsel</h2>{members.map((person) => <Link key={person.id} href={"/counsel/" + encodeURIComponent(person.id)} aria-current={person.id === id ? "page" : undefined}>{person.name}</Link>)}</nav>
  </div></section>;
}
