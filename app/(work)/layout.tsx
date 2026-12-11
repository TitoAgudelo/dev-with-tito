import type { Metadata, Viewport } from "next";

import "../globals.css";
import "../negocios.css";
import { NEGOCIOS_COPY, NEGOCIOS_ORIGIN } from "../../content/negocios";
import { rootViewport } from "../../lib/viewport";

export const metadata: Metadata = {
  metadataBase: new URL(NEGOCIOS_ORIGIN),
  title: NEGOCIOS_COPY.meta.title,
  description: NEGOCIOS_COPY.meta.description,
  alternates: { canonical: NEGOCIOS_ORIGIN },
  openGraph: {
    title: NEGOCIOS_COPY.meta.title,
    description: NEGOCIOS_COPY.meta.description,
    url: NEGOCIOS_ORIGIN,
    siteName: "Tito Agudelo",
    locale: "es_CO",
    type: "website",
  },
};

export const viewport: Viewport = rootViewport;

/** Standalone document for work.tito.website: no portfolio header, footer or Ask Tito launcher. */
export default function WorkLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-theme="light">
      <head>
        {/* Preload the display font so the headline does not reflow when Anton swaps in. */}
        <link rel="preload" href="/fonts/anton/anton-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased">
        <a className="skip-link" href="#main-content">{NEGOCIOS_COPY.ui.skipToContent}</a>
        {children}
      </body>
    </html>
  );
}
