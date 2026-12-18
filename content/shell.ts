/** Header, footer and skip-link text for each language. */
import { SOLUTIONS_PATHS, type Locale } from "../lib/i18n";
import { heroCopy } from "./hero";
import { profile } from "./profile";
import { publishedNavigation, siteConfig, type NavigationItem } from "./site";

export interface ShellCopy {
  readonly skipLink: string;
  readonly homeLabel: string;
  readonly openNavigation: string;
  readonly closeNavigation: string;
  readonly primaryNavigation: string;
  readonly footerNavigation: string;
  readonly cta: string;
  readonly resume: string;
  readonly email: string;
  readonly newTab: string;
  readonly availability: string;
  readonly backToTop: string;
  readonly roleLine: string;
  readonly shareImageAlt: string;
  readonly nav: Readonly<Record<string, string>>;
}

export const SHELL_COPY: Readonly<Record<Locale, ShellCopy>> = {
  en: {
    skipLink: "Skip to main content",
    homeLabel: "Home",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    primaryNavigation: "Primary",
    footerNavigation: "Footer navigation",
    cta: heroCopy.primaryCta.label,
    resume: siteConfig.resume.label,
    email: "Email",
    newTab: "(opens in a new tab)",
    availability: "Available for work",
    backToTop: "Back to top",
    roleLine: `${profile.role} · ${siteConfig.location} · Remote worldwide`,
    shareImageAlt: `${siteConfig.name} — ${profile.role}`,
    nav: Object.fromEntries(publishedNavigation.map((item) => [item.id, item.label])),
  },
  es: {
    skipLink: "Saltar al contenido principal",
    homeLabel: "Inicio",
    openNavigation: "Abrir navegación",
    closeNavigation: "Cerrar navegación",
    primaryNavigation: "Principal",
    footerNavigation: "Navegación del pie de página",
    cta: "Trabaja conmigo",
    resume: "Hoja de vida (PDF, en inglés)",
    email: "Correo",
    newTab: "(se abre en una pestaña nueva)",
    availability: "Disponible para trabajar",
    backToTop: "Volver arriba",
    roleLine: `Ingeniero de software senior · ${siteConfig.location} · Remoto para todo el mundo`,
    shareImageAlt: `${siteConfig.name} — Ingeniero de software senior`,
    nav: {
      work: "Proyectos",
      expertise: "Experiencia",
      about: "Sobre mí",
      solutions: "Soluciones",
      ask: "Ask Tito",
      contact: "Contacto",
    },
  },
};

const SPANISH_HREFS: Readonly<Record<string, string>> = {
  solutions: SOLUTIONS_PATHS.es,
  contact: `${SOLUTIONS_PATHS.es}#solutions-contact`,
};

const ENGLISH_ONLY: ReadonlySet<string> = new Set(["work", "expertise", "about"]);

export function shellNavigation(locale: Locale): readonly NavigationItem[] {
  return publishedNavigation.map((item) => ({
    ...item,
    label: SHELL_COPY[locale].nav[item.id] ?? item.label,
    href: locale === "es" ? SPANISH_HREFS[item.id] ?? item.href : item.href,
    englishOnly: locale === "es" && ENGLISH_ONLY.has(item.id),
  }));
}
