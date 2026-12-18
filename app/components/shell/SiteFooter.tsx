import Link from "next/link";

import { SHELL_COPY, shellNavigation } from "../../../content/shell";
import { siteConfig } from "../../../content/site";
import type { Locale } from "../../../lib/i18n";
import Container from "../foundation/Container";
import EnglishBadge from "./EnglishBadge";
import SiteLogo from "./SiteLogo";

export default function SiteFooter({ locale }: { readonly locale: Locale }) {
  const copy = SHELL_COPY[locale];

  return (
    <footer className="site-footer" data-nav-theme="light">
      <Container>
        <div className="site-footer__primary">
          <SiteLogo homeLabel={copy.homeLabel} />
          <nav aria-label={copy.footerNavigation}>
            <ul className="footer-links">
              {shellNavigation(locale).map((item) => (
                <li key={item.id}>
                  <Link href={item.href}>{item.label}{item.englishOnly ? <EnglishBadge /> : null}</Link>
                </li>
              ))}
              <li>
                <Link href={siteConfig.resume.url}>{copy.resume}</Link>
              </li>
              {siteConfig.socialProfiles.map((profile) => (
                <li key={profile.id}>
                  <a href={profile.url} target="_blank" rel="me noreferrer">
                    {profile.label}
                    <span className="visually-hidden"> {copy.newTab}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${siteConfig.email}`}>{copy.email}</a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="site-footer__meta">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}.</p>
          <p>{copy.roleLine}</p>
          <p className="availability"><span className="availability__dot" aria-hidden="true" />{copy.availability}</p>
          <p><a href="#main-content">{copy.backToTop} ↑</a></p>
        </div>
      </Container>
    </footer>
  );
}
