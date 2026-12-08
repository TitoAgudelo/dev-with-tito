import "../../globals.css";
import "../../site-header.css";
import "../../ask-launcher.css";
import "../../solutions.css";
import { SHELL_COPY } from "../../../content/shell";
import type { Locale } from "../../../lib/i18n";
import AskTitoLauncher from "../ask-tito/AskTitoLauncher";
import MainContent from "./MainContent";
import NavStateController from "./NavStateController";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import SkipLink from "./SkipLink";

interface SiteDocumentProps {
  readonly locale: Locale;
  readonly children: React.ReactNode;
}

export default function SiteDocument({ locale, children }: SiteDocumentProps) {
  return (
    <html lang={locale} data-theme="light">
      <body className="font-sans antialiased">
        <SkipLink label={SHELL_COPY[locale].skipLink} />
        <NavStateController />
        <SiteHeader locale={locale} />
        <MainContent>{children}</MainContent>
        <SiteFooter locale={locale} />
        <AskTitoLauncher />
      </body>
    </html>
  );
}
