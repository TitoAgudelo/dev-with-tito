import {
  BUDGET_OPTIONS,
  CONSENT_VERSION,
  NEED_OPTIONS,
  SECTOR_OPTIONS,
  TIMELINE_OPTIONS,
  type Option,
} from "../content/solicitud";

export const LEAD_STATUSES = [
  { id: "nuevo", label: "Nuevo" },
  { id: "contactado", label: "Contactado" },
  { id: "propuesta", label: "Propuesta enviada" },
  { id: "ganado", label: "Ganado" },
  { id: "en_curso", label: "En curso" },
  { id: "finalizado", label: "Finalizado" },
  { id: "perdido", label: "Perdido" },
] as const satisfies readonly Option[];

export type LeadStatus = (typeof LEAD_STATUSES)[number]["id"];

export const OPEN_STATUSES: readonly LeadStatus[] = ["nuevo", "contactado", "propuesta"];
export const PROJECT_STATUSES: readonly LeadStatus[] = ["ganado", "en_curso"];
export const CLOSED_STATUSES: readonly LeadStatus[] = ["finalizado", "perdido"];

export function isLeadStatus(value: unknown): value is LeadStatus {
  return typeof value === "string" && LEAD_STATUSES.some((status) => status.id === value);
}

export interface LeadRow {
  readonly id: string;
  readonly created_at: string;
  readonly updated_at: string;
  readonly name: string;
  readonly whatsapp: string;
  readonly email: string | null;
  readonly business_name: string | null;
  readonly sector: string | null;
  readonly needs: readonly string[];
  readonly description: string;
  readonly timeline: string | null;
  readonly target_date: string | null;
  readonly budget: string | null;
  readonly source_plan: string | null;
  readonly source_page: string | null;
  readonly utm: Record<string, string>;
  readonly status: LeadStatus;
  readonly next_follow_up: string | null;
  readonly closed_at: string | null;
}

export interface LeadNoteRow {
  readonly id: string;
  readonly lead_id: string;
  readonly created_at: string;
  readonly kind: "nota" | "estado" | "sistema";
  readonly body: string;
}

export interface LeadInsert {
  readonly name: string;
  readonly whatsapp: string;
  readonly email: string | null;
  readonly business_name: string | null;
  readonly sector: string | null;
  readonly needs: string[];
  readonly description: string;
  readonly timeline: string | null;
  readonly target_date: string | null;
  readonly budget: string | null;
  readonly source_plan: string | null;
  readonly source_page: string | null;
  readonly utm: Record<string, string>;
  readonly consent_at: string;
  readonly consent_version: string;
}

export type ValidationResult =
  | { readonly ok: true; readonly lead: LeadInsert }
  | { readonly ok: false; readonly error: string };

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const text = (value: unknown, max: number): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().replace(/\s+/g, " ");
  return trimmed.length === 0 ? null : trimmed.slice(0, max);
};

const inOptions = (options: readonly Option[], value: unknown): string | null =>
  typeof value === "string" && options.some((option) => option.id === value) ? value : null;

/** Keeps digits and a leading +; Colombian 10-digit mobiles get +57. */
export function normalizeWhatsapp(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const digits = value.replace(/[^\d]/g, "");
  if (digits.length === 10 && digits.startsWith("3")) return `57${digits}`;
  if (digits.length < 8 || digits.length > 15) return null;
  return digits;
}

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function validateLeadInput(body: unknown, now: Date = new Date()): ValidationResult {
  if (!body || typeof body !== "object") return { ok: false, error: "Solicitud inválida." };
  const input = body as Record<string, unknown>;

  // Honeypot: real people never fill this hidden field.
  if (typeof input.website === "string" && input.website.trim() !== "") {
    return { ok: false, error: "Solicitud inválida." };
  }

  const needs = Array.isArray(input.needs)
    ? [...new Set(input.needs.filter((need): need is string => inOptions(NEED_OPTIONS, need) !== null))]
    : [];
  if (needs.length === 0) return { ok: false, error: "Elige al menos una opción de lo que necesitas." };

  const description = text(input.description, 2000);
  if (!description || description.length < 5) return { ok: false, error: "Cuéntame en una o dos frases qué quieres lograr." };

  const name = text(input.name, 120);
  if (!name || name.length < 2) return { ok: false, error: "Escribe tu nombre." };

  const whatsapp = normalizeWhatsapp(input.whatsapp);
  if (!whatsapp) return { ok: false, error: "Revisa tu número de WhatsApp." };

  const email = text(input.email, 254);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Revisa tu correo." };

  if (input.consent !== true) return { ok: false, error: "Necesito tu autorización para el tratamiento de datos." };

  let targetDate: string | null = null;
  if (typeof input.targetDate === "string" && input.targetDate !== "") {
    if (!isIsoDate(input.targetDate)) return { ok: false, error: "Revisa la fecha." };
    const today = now.toISOString().slice(0, 10);
    if (input.targetDate < today) return { ok: false, error: "La fecha debe ser de hoy en adelante." };
    targetDate = input.targetDate;
  }

  const utmInput = input.utm && typeof input.utm === "object" ? input.utm as Record<string, unknown> : {};
  const utm: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = text(utmInput[key], 120);
    if (value) utm[key] = value;
  }

  return {
    ok: true,
    lead: {
      name,
      whatsapp,
      email,
      business_name: text(input.businessName, 160),
      sector: inOptions(SECTOR_OPTIONS, input.sector),
      needs,
      description,
      timeline: inOptions(TIMELINE_OPTIONS, input.timeline),
      target_date: targetDate,
      budget: inOptions(BUDGET_OPTIONS, input.budget),
      source_plan: text(input.sourcePlan, 40),
      source_page: text(input.sourcePage, 200),
      utm,
      consent_at: now.toISOString(),
      consent_version: CONSENT_VERSION,
    },
  };
}

export function whatsappLink(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
