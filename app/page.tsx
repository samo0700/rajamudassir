import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { CounselTeam } from "@/components/counsel-team";
import { getPublicSettings, getServices } from "@/lib/data";
import { firm } from "@/lib/firm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, services] = await Promise.all([getPublicSettings(), getServices()]);
  const featured = services.filter((service) => service.featured);
  const practiceAreas = (featured.length ? featured : services).slice(0, 5);
  return <>
    <section className="hero skb-home-hero">
      <div className="wrap hero-inner">
        <div className="hero-content">
          <span className="eyebrow">{firm.websiteName}</span>
          <h1>Clear counsel.<em>Steady advocacy.</em></h1>
          <p className="hero-copy">Our counsel brings together civil, criminal, family, corporate, and tax / FBR practice. Speak with our office about the support your matter needs.</p>
          <div className="hero-actions"><Link className="button button-primary" href="/consultation">Request a consultation <ArrowRight size={17} /></Link></div>
        </div>
        <figure className="hero-court-photo">
          <svg className="court-hero-art" viewBox="0 0 1536 1024" preserveAspectRatio="xMidYMin slice" role="img" aria-label="Architectural illustration of Lahore High Court with Pakistan’s flag above the entrance">
            <defs>
              <clipPath id="court-flag-outline">
                <path d="M 774,173 C 793,177 805,198 824,208 L 837,212 L 838,242 C 814,239 801,226 774,210 Z" />
              </clipPath>
              <filter id="court-flag-wave" x="760" y="155" width="100" height="110" filterUnits="userSpaceOnUse">
                <feTurbulence type="fractalNoise" baseFrequency=".025 .045" numOctaves="1" result="wind">
                  <animate attributeName="baseFrequency" values=".025 .045;.042 .06;.025 .045" dur="2.8s" repeatCount="indefinite" />
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="wind" scale="4" xChannelSelector="R" yChannelSelector="G">
                  <animate attributeName="scale" values="2;7;2" dur="2.8s" repeatCount="indefinite" />
                </feDisplacementMap>
              </filter>
            </defs>
            <image href="/skb-court-golden-hour.png" width="1536" height="1024" />
            <g className="court-flag-motion" clipPath="url(#court-flag-outline)">
              <image href="/skb-court-golden-hour.png" width="1536" height="1024" filter="url(#court-flag-wave)" />
            </g>
          </svg>
          <figcaption>
            <span>Lahore High Court · Architectural illustration</span>
          </figcaption>
        </figure>
      </div>
    </section>
    <section className="section"><div className="wrap"><div className="section-heading section-heading-inline"><div><span className="eyebrow">Our counsel</span><h2>Meet our counsel.</h2></div><Link className="text-link" href="/about#our-team">Meet our team <ArrowUpRight size={15} /></Link></div><CounselTeam officePhone={settings.phone} /></div></section>
    {practiceAreas.length > 0 && <section className="section home-expertise" aria-labelledby="home-expertise-title">
      <div className="wrap">
        <div className="section-heading section-heading-inline">
          <h2 id="home-expertise-title">Our expertise</h2>
          <Link className="text-link" href="/services">View all practice areas <ArrowUpRight size={15} /></Link>
        </div>
        <div className="home-expertise-grid">{practiceAreas.map((service) => (
          <Link className="home-expertise-link" href={`/services/${service.slug}`} key={service.id}>
            {service.title}<ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        ))}</div>
      </div>
    </section>}
    <section className="section approach-section">
      <div className="wrap approach-grid">
        <div className="approach-intro"><span className="eyebrow">Working together</span><h2>A clear process, from the first conversation.</h2><p>Understanding the situation comes first. The next steps are discussed with care, with a focus on what is relevant to your matter.</p><Link href="/consultation" className="text-link">Request a consultation <ArrowUpRight size={15} /></Link></div>
        <div className="approach-list"><article className="approach-item"><span>01</span><div><h3>Listen and understand</h3><p>Share the key facts and any questions you have so the matter can be understood in context.</p></div></article><article className="approach-item"><span>02</span><div><h3>Consider the options</h3><p>Discuss relevant information, potential processes, and the documents that may be needed.</p></div></article><article className="approach-item"><span>03</span><div><h3>Agree on next steps</h3><p>Where representation is appropriate, clarify the scope of work and practical next steps.</p></div></article></div>
      </div>
    </section>
    <section className="section section-compact"><div className="wrap office-cta"><div><span className="eyebrow"><MapPin size={13} /> Office · {settings.city || firm.city}</span><h2>Speak with our office about your matter.</h2><p>{settings.address || firm.address}, {settings.city || firm.city}</p></div><Link href="/contact" className="button button-primary">Office details <ArrowRight size={16} /></Link></div></section>
  </>;
}
