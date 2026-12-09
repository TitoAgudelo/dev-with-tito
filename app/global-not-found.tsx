import type { Metadata, Viewport } from "next";

import { rootMetadata } from "../lib/metadata";
import { rootViewport } from "../lib/viewport";
import NotFoundPage from "./(en)/not-found";
import SiteDocument from "./components/shell/SiteDocument";

export const metadata: Metadata = { ...rootMetadata, title: "Page not found", robots: { index: false } };
export const viewport: Viewport = rootViewport;

export default function GlobalNotFound() {
  return (
    <SiteDocument locale="en">
      <NotFoundPage />
    </SiteDocument>
  );
}
