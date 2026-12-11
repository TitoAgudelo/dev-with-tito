/* eslint-disable @next/next/no-html-link-for-pages -- on work.tito.website "/" is a middleware rewrite to a different root layout; a full navigation is intended. */

import { NEGOCIOS_COPY as copy, NEGOCIOS_WHATSAPP } from "../../../content/negocios";
import { siteConfig } from "../../../content/site";
import { Avatar } from "./ChatParts";

/** Top bar for the form and legal pages. */
export function NegociosHeader() {
  return (
    <header className="c-head c-head--page">
      <a href="/" className="c-head__who">
        <Avatar speaker="tito" size="md" />
        <span>
          <strong>{copy.brand}</strong>
          <small><i className="c-online" aria-hidden="true" />{copy.chat.status}</small>
        </span>
      </a>
      <a className="c-head__back" href="/">{copy.ui.back}<span className="c-head__back-long">{copy.ui.backLong}</span></a>
    </header>
  );
}

export function NegociosFooter({ big = false }: { readonly big?: boolean }) {
  const year = new Date().getFullYear();
  return (
    <footer className={`n-footer${big ? " n-footer--big" : ""}`}>
      {big ? <p className="n-display n-footer__title">{copy.footer.title}</p> : null}
      <div className="n-footer__cols">
        <div className="n-footer__brand">
          <strong className="n-display">{copy.brand}</strong>
          <p>{copy.brandTag}. {copy.ui.location}</p>
        </div>
        <div>
          <h2>{copy.footer.exploreTitle}</h2>
          <ul>
            {copy.nav.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h2>{copy.footer.servicesTitle}</h2>
          <ul>
            {copy.services.items.map((service) => <li key={service.id}><a href="/#servicios">{service.title}</a></li>)}
          </ul>
        </div>
        <div>
          <h2>{copy.footer.contactTitle}</h2>
          <ul>
            {NEGOCIOS_WHATSAPP ? <li><a href={`https://wa.me/${NEGOCIOS_WHATSAPP}`}>WhatsApp</a></li> : null}
            <li><a href={`mailto:${siteConfig.email}`}>{copy.ui.email}</a></li>
            {siteConfig.socialProfiles.filter((profile) => profile.id === "linkedin").map((profile) => (
              <li key={profile.id}><a href={profile.url}>{profile.label}</a></li>
            ))}
            <li><a href={siteConfig.canonicalOrigin}>{copy.portfolioLabel}</a></li>
          </ul>
        </div>
      </div>
      <div className="n-footer__bottom">
        <span>© {year} {copy.brand}</span>
        <a href="/privacidad">{copy.ui.privacyFull}</a>
      </div>
    </footer>
  );
}
