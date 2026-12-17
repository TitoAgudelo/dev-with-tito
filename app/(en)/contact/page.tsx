import type { Metadata } from "next";

import "../../contact.css";
import { CONTACT_PAGE as copy } from "../../../content/contact";
import { NEGOCIOS_WHATSAPP } from "../../../content/negocios";
import { SHELL_COPY } from "../../../content/shell";
import { siteConfig } from "../../../content/site";
import { createPageMetadata } from "../../../lib/metadata";
import ContactPanel from "../../components/contact/ContactPanel";

export const metadata: Metadata = createPageMetadata({ ...copy.meta, path: "/contact" });

export default function ContactPage() {
  const social = (id: "github" | "linkedin") => siteConfig.socialProfiles.find((item) => item.id === id)!.url;
  const links = [
    { href: `mailto:${siteConfig.email}`, label: copy.links.email },
    { href: social("linkedin"), label: copy.links.linkedin },
    ...(NEGOCIOS_WHATSAPP ? [{ href: `https://wa.me/${NEGOCIOS_WHATSAPP}`, label: copy.links.whatsapp }] : []),
    { href: siteConfig.resume.url, label: copy.links.resume },
    { href: social("github"), label: copy.links.github },
  ];

  return (
    <div className="contact-page">
      <div className="contact-intro">
        <h1>{copy.heading}</h1>
        <p>{copy.lead}</p>
      </div>
      <ContactPanel />
      <div className="contact-direct">
        <ul aria-label={copy.linksLabel}>
          {links.map((link) => <li key={link.label}><a href={link.href} rel="me noreferrer">{link.label}</a></li>)}
        </ul>
        <p className="availability"><span className="availability__dot" aria-hidden="true" />{SHELL_COPY.en.availability}</p>
      </div>
    </div>
  );
}
