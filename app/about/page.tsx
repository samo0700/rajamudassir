import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CounselTeam } from "@/components/counsel-team";
import { getPublicSettings } from "@/lib/data";
import { firm } from "@/lib/firm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Our Firm & Counsel", description: "Meet the SKB counsel team at The Law Consulate, adjacent to Lahore High Court, with practice in civil, criminal, family, corporate, and tax / FBR matters." };

export default async function AboutPage() {
  const settings = await getPublicSettings();
  return <>
    <section className="bg-[#101e30] text-[#fffaf2]" aria-labelledby="about-title">
      <div className="wrap grid items-center gap-8 py-10 md:grid-cols-2 md:gap-12 md:py-16">
        <div>
          <span className="eyebrow" style={{ color: "#ead0a1" }}>Our firm · Lahore</span>
          <h1 id="about-title" className="mt-4 mb-5 text-4xl leading-tight md:text-5xl" style={{ fontFamily: "var(--serif)" }}>About {firm.websiteName}</h1>
          <p className="max-w-xl text-base leading-relaxed text-[#e2ddd3]">{firm.introduction}</p>
          <Link className="button button-primary mt-6" href="/consultation">Request a consultation <ArrowRight size={16} /></Link>
        </div>
        <figure className="m-0 overflow-hidden rounded-xl border border-[#b89a5a]/40">
          <Image src={firm.teamImage} alt="The Law Consulate legal team in Lahore" width={1024} height={765} sizes="(max-width: 767px) 100vw, 50vw" className="block h-auto w-full" />
        </figure>
      </div>
    </section>
    <section className="section section-compact" id="our-team" style={{ background: "#fbfaf7" }}><div className="wrap"><div className="section-heading"><span className="eyebrow">Our counsel</span><h2>Meet the SKB team.</h2><p>Our counsel and their practice areas are listed below. Consultation requests are coordinated through our main office.</p></div><CounselTeam officePhone={settings.phone} /></div></section>
    <section className="section approach-section"><div className="wrap approach-grid"><div className="approach-intro"><span className="eyebrow">Our approach</span><h2>Clear information. Considered decisions.</h2><p>We focus on understanding the matter, explaining the proposed process, and preparing the agreed work with care.</p></div><div className="approach-list"><article className="approach-item"><span>01</span><div><h3>Listen carefully</h3><p>We begin with your account, documents, and concerns.</p></div></article><article className="approach-item"><span>02</span><div><h3>Explain the process</h3><p>We discuss relevant steps and practical considerations.</p></div></article><article className="approach-item"><span>03</span><div><h3>Prepare with care</h3><p>We approach each agreed matter with attention to its facts and requirements.</p></div></article></div></div></section>
    <section className="section section-compact"><div className="wrap office-cta"><div><span className="eyebrow">Our office</span><h2>Start with a conversation.</h2><p>{settings.address}, {settings.city}. Contact us to discuss arranging a consultation.</p></div><Link className="button button-primary" href="/contact">Get in touch <ArrowUpRight size={16} /></Link></div></section>
  </>;
}
