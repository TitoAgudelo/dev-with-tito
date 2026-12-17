/**
 * Static routes listed in the sitemap, with the ISO date of their last visible
 * change. Bump the date when you edit a page's content.
 */
export const staticPages = [
  { path: "", updatedAt: "2026-12-17" },
  { path: "/contact", updatedAt: "2026-12-17" },
  { path: "/work", updatedAt: "2026-12-08" },
  { path: "/expertise", updatedAt: "2026-12-08" },
  { path: "/about", updatedAt: "2026-12-08" },
  { path: "/solutions", updatedAt: "2026-12-08" },
  { path: "/es/soluciones", updatedAt: "2026-12-08" },
  { path: "/ask", updatedAt: "2026-12-08" },
  { path: "/rag", updatedAt: "2026-11-06" },
] as const;

/** Public routes of work.tito.website. */
export const workPages = [
  { path: "", updatedAt: "2026-12-17" },
  { path: "/solicitud", updatedAt: "2026-12-11" },
  { path: "/privacidad", updatedAt: "2026-12-10" },
] as const;
