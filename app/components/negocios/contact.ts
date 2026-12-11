import { NEGOCIOS_WHATSAPP, NEGOCIOS_WHATSAPP_GREETING } from "../../../content/negocios";
import { siteConfig } from "../../../content/site";

/** WhatsApp link with a prefilled message; falls back to email until the number is set. */
export function negociosContactHref(extra?: string): string {
  const text = extra ? `${NEGOCIOS_WHATSAPP_GREETING} ${extra}` : NEGOCIOS_WHATSAPP_GREETING;
  if (NEGOCIOS_WHATSAPP) return `https://wa.me/${NEGOCIOS_WHATSAPP}?text=${encodeURIComponent(text)}`;
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent("Cotización para mi negocio")}&body=${encodeURIComponent(text)}`;
}
