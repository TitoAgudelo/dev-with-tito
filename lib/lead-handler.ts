import { NextResponse } from "next/server";

import { NEGOCIOS_ORIGIN } from "../content/negocios";
import { BUDGET_OPTIONS, NEED_OPTIONS, SECTOR_OPTIONS, TIMELINE_OPTIONS, optionLabel } from "../content/solicitud";
import { CONTACT_EMAIL_TO, type ContactEmailPayload } from "./contact-email";
import { validateLeadInput, type LeadInsert } from "./leads";

export const LEAD_EMAIL_FROM = "Tito Agudelo <contact@tito.website>";

interface LeadHandlerDependencies {
  readonly insertLead: (lead: LeadInsert) => Promise<{ readonly id: string }>;
  /** Best effort: a failed notification never loses the request, it is already stored. */
  readonly sendEmail?: (payload: ContactEmailPayload) => Promise<unknown>;
  readonly logger?: Pick<Console, "error">;
  readonly now?: () => Date;
}

export function leadSummary(lead: LeadInsert): string {
  return [
    `Nombre: ${lead.name}`,
    `WhatsApp: +${lead.whatsapp}`,
    `Correo: ${lead.email ?? "—"}`,
    `Negocio: ${lead.business_name ?? "—"} (${optionLabel(SECTOR_OPTIONS, lead.sector)})`,
    `Necesita: ${lead.needs.map((need) => optionLabel(NEED_OPTIONS, need)).join(", ")}`,
    `Para cuándo: ${optionLabel(TIMELINE_OPTIONS, lead.timeline)}${lead.target_date ? ` · fecha ${lead.target_date}` : ""}`,
    `Presupuesto: ${optionLabel(BUDGET_OPTIONS, lead.budget)}`,
    lead.source_plan ? `Plan: ${lead.source_plan}` : null,
    "",
    lead.description,
  ].filter((line) => line !== null).join("\n");
}

export function createLeadHandler({ insertLead, sendEmail, logger = console, now = () => new Date() }: LeadHandlerDependencies) {
  return async function handleLeadRequest(request: Request) {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
    }

    const result = validateLeadInput(body, now());
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });

    let id: string;
    try {
      ({ id } = await insertLead(result.lead));
    } catch (error) {
      logger.error("Lead insert failed.", { message: error instanceof Error ? error.message.slice(0, 200) : "unknown" });
      return NextResponse.json(
        { error: "No pude guardar tu solicitud. Escríbeme por WhatsApp, por favor." },
        { status: 502 },
      );
    }

    if (sendEmail) {
      const lead = result.lead;
      const notifications: Promise<unknown>[] = [
        sendEmail({
          from: LEAD_EMAIL_FROM,
          to: CONTACT_EMAIL_TO,
          replyTo: lead.email ?? CONTACT_EMAIL_TO,
          subject: `[Nueva solicitud] ${lead.business_name ?? lead.name}`,
          text: `${leadSummary(lead)}\n\nAbrir en el panel: ${NEGOCIOS_ORIGIN}/admin/solicitudes/${id}`,
        }),
      ];
      if (lead.email) {
        notifications.push(sendEmail({
          from: LEAD_EMAIL_FROM,
          to: lead.email,
          replyTo: CONTACT_EMAIL_TO,
          subject: "Recibí tu solicitud",
          text: `Hola ${lead.name.split(" ")[0]},\n\nGracias por escribirme. Recibí tu solicitud y en menos de 24 horas te contacto por WhatsApp para conversar sobre tu proyecto.\n\nTito Agudelo\n${NEGOCIOS_ORIGIN}`,
        }));
      }
      const settled = await Promise.allSettled(notifications);
      for (const outcome of settled) {
        if (outcome.status === "rejected") logger.error("Lead notification failed.", { id });
      }
    }

    return NextResponse.json({ success: true });
  };
}
