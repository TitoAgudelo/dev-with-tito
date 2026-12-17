import Link from "next/link";

import { HOME_COPY } from "../../../content/home";
import { siteConfig } from "../../../content/site";

/** The page's `#contact` target: header, hero and /contact all land here. */
export default function HomeCta() {
  const { cta } = HOME_COPY;
  return (
    <section id="contact" className="home-section home-section--dark home-cta" data-nav-theme="dark" data-nav-section="contact" aria-labelledby="home-cta-title">
      <div className="home-wrap">
        <p className="log">{cta.log}</p>
        <h2 id="home-cta-title">{cta.heading}</h2>
        <p className="home-cta__lead">{cta.lead}</p>
        <ul className="home-cta__links">
          <li><Link className="is-primary" href="/contact">{cta.work}</Link></li>
          {cta.whatsappHref ? <li><a href={cta.whatsappHref}>{cta.whatsapp}</a></li> : null}
          <li><a href={siteConfig.resume.url}>{cta.resume}</a></li>
          {siteConfig.socialProfiles.map((profile) => (
            <li key={profile.id}><a href={profile.url} target="_blank" rel="me noreferrer">{profile.label}</a></li>
          ))}
        </ul>
        <p className="home-cta__email"><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
        <a className="home-business" href={cta.business.href} lang={cta.business.lang}>
          <b>{cta.business.title}</b>
          <span>{cta.business.link}</span>
        </a>
      </div>
    </section>
  );
}
