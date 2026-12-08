import type { Metadata, Viewport } from "next";

import { rootMetadata } from "../../lib/metadata";
import { rootViewport } from "../../lib/viewport";
import SiteDocument from "../components/shell/SiteDocument";

export const metadata: Metadata = rootMetadata;
export const viewport: Viewport = rootViewport;

export default function SpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}
