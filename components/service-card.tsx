import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Building2, FileText, Gavel, Scale, Users } from "lucide-react";
import { CounselContact } from "@/components/counsel-contact";
import type { Service } from "@/lib/types";

function ServiceIcon({ slug }: { slug: string }) {
  const props = { size: 22, strokeWidth: 1.6, "aria-hidden": true as const };
  switch (slug) {
    case "civil-law": return <Scale {...props} />;
    case "criminal-law": return <Gavel {...props} />;
    case "family-law": return <Users {...props} />;
    case "corporate-law": return <Building2 {...props} />;
    case "tax-fbr-matters": return <FileText {...props} />;
    default: return <BriefcaseBusiness {...props} />;
  }
}

export function ServiceCard({ service, officePhone = "" }: { service: Service; officePhone?: string }) {
  const href = `/services/${service.slug}`;
  return <article className="service-card">
    <span className="service-card-icon"><ServiceIcon slug={service.slug} /></span>
    <h3 className="service-card-title"><Link href={href}>{service.title}</Link></h3>
    <p className="service-card-copy">{service.short_description}</p>
    <CounselContact service={service} officePhone={officePhone} compact />
    <Link className="service-card-link" href={href}>Explore service <ArrowUpRight size={16} /></Link>
  </article>;
}
