"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Scale, X } from "lucide-react";
import { firm } from "@/lib/firm";

const links = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"]
];

export function SiteHeader({ logoUrl = firm.logoUrl, expertise = [] }: { logoUrl?: string | null; expertise?: { title: string; slug: string }[] }) {
  const [open, setOpen] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header" onKeyDown={(event) => {
    if (event.key === "Escape" && expertiseOpen) {
      setExpertiseOpen(false);
      event.currentTarget.querySelector<HTMLButtonElement>(".expertise-toggle")?.focus();
      return;
    }
    if (event.key === "Escape" && open) {
      setOpen(false);
      event.currentTarget.querySelector<HTMLButtonElement>(".mobile-toggle")?.focus();
    }
  }}>
    <div className="header-inner wrap">
      <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label={`${firm.websiteName} home`}>
        {logoUrl ? <Image className="brand-logo" src={logoUrl} alt="" width={42} height={42} unoptimized /> : <span className="brand-mark"><Scale size={22} strokeWidth={1.5} /></span>}
        <span><strong>{firm.websiteName}</strong><small>{firm.tagline}</small></span>
      </Link>
      <button className="mobile-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-navigation" onClick={() => { setOpen(!open); setExpertiseOpen(false); }}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav id="site-navigation" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href]) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
          return <Link key={href} href={href} aria-current={active ? (pathname === href ? "page" : "location") : undefined} onClick={() => setOpen(false)}>{label}</Link>;
        })}
        {expertise.length > 0 && <div className="expertise-menu" onPointerEnter={(event) => { if (event.pointerType === "mouse" && !open) setExpertiseOpen(true); }} onPointerLeave={(event) => { if (event.pointerType === "mouse" && !open && !event.currentTarget.contains(document.activeElement)) setExpertiseOpen(false); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setExpertiseOpen(false); }}>
          <button className="expertise-toggle" type="button" aria-expanded={expertiseOpen} aria-controls="expertise-links" onClick={(event) => setExpertiseOpen(event.detail > 0 && !open ? true : !expertiseOpen)}>Expertise <ChevronDown size={15} aria-hidden="true" /></button>
          <div id="expertise-links" className="expertise-links" hidden={!expertiseOpen}>
            {expertise.map(({ title, slug }) => <Link key={slug} href={"/services/" + encodeURIComponent(slug)} onClick={() => { setExpertiseOpen(false); setOpen(false); }}>{title}</Link>)}
          </div>
        </div>}
        <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => { setExpertiseOpen(false); setOpen(false); }}>Contact</Link>
        <Link className="nav-cta" href="/consultation" onClick={() => setOpen(false)}>Request a consultation <ArrowUpRight size={16} /></Link>
      </nav>
    </div>
  </header>;
}
