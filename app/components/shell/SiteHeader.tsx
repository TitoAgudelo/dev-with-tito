import { SHELL_COPY, shellNavigation } from "../../../content/shell";
import type { Locale } from "../../../lib/i18n";
import Container from "../foundation/Container";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import SiteLogo from "./SiteLogo";

export default function SiteHeader({ locale }: { readonly locale: Locale }) {
  const copy = SHELL_COPY[locale];
  const navigation = shellNavigation(locale);
  const routeItems = navigation.filter((item) => item.id !== "contact");
  const contactItem = navigation.find((item) => item.id === "contact");

  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <SiteLogo homeLabel={copy.homeLabel} />
        <div className="site-header__actions">
          <DesktopNav items={routeItems} label={copy.primaryNavigation} />
          {contactItem ? (
            <a className="button-link button-link--primary button-link--compact site-header__cta" href={contactItem.href}>
              {copy.cta}
            </a>
          ) : null}
          <MobileNav items={navigation} copy={copy} />
        </div>
      </Container>
    </header>
  );
}
