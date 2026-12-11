import { notFound } from "next/navigation";

import { BUDGET_OPTIONS, NEED_OPTIONS, SECTOR_OPTIONS, TIMELINE_OPTIONS, optionLabel } from "../../../../../../content/solicitud";
import { formatDate, formatDateTime } from "../../../../../../lib/admin-format";
import { LEAD_STATUSES, whatsappLink, type LeadNoteRow, type LeadRow } from "../../../../../../lib/leads";
import { getSupabaseAdmin } from "../../../../../../lib/supabase-admin";
import { addNote, setFollowUp, updateStatus } from "../../../actions";

export default async function LeadDetail({ params }: { readonly params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const supabase = getSupabaseAdmin();
  const [{ data: lead }, { data: notes }] = await Promise.all([
    supabase.from("leads").select("*").eq("id", id).maybeSingle(),
    supabase.from("lead_notes").select("*").eq("lead_id", id).order("created_at", { ascending: false }),
  ]);
  if (!lead) notFound();

  const row = lead as LeadRow;
  const firstName = row.name.split(" ")[0];
  const needs = row.needs.map((need) => optionLabel(NEED_OPTIONS, need).toLowerCase()).join(", ");
  const greeting = `Hola ${firstName}, soy Tito Agudelo. Recibí tu solicitud sobre ${needs}${row.business_name ? ` para ${row.business_name}` : ""}. ¿Tienes unos minutos para conversar?`;
  const utm = Object.entries(row.utm ?? {});

  return (
    <article className="admin-detail">
      <a href="/admin" className="admin-back">← Solicitudes</a>

      <header className="admin-detail__head">
        <div>
          <h1>{row.business_name ?? row.name}</h1>
          <p>{row.business_name ? `${row.name} · ` : ""}Llegó el {formatDateTime(row.created_at)}</p>
        </div>
        <form key={row.status} action={updateStatus} className="admin-status-form">
          <input type="hidden" name="id" value={row.id} />
          <label htmlFor="status">Estado</label>
          <select id="status" name="status" defaultValue={row.status}>
            {LEAD_STATUSES.map((status) => <option key={status.id} value={status.id}>{status.label}</option>)}
          </select>
          <button type="submit" className="btn-outline">Guardar</button>
        </form>
      </header>

      <div className="admin-actions">
        <a className="button-link button-link--primary" href={whatsappLink(row.whatsapp, greeting)} target="_blank" rel="noopener">WhatsApp</a>
        <a className="btn-outline" href={`tel:+${row.whatsapp}`}>Llamar</a>
        {row.email ? <a className="btn-outline" href={`mailto:${row.email}`}>Correo</a> : null}
      </div>

      <div className="admin-detail__grid">
        <section className="admin-card">
          <h2>Solicitud</h2>
          <p className="admin-description">{row.description}</p>
          <dl className="admin-dl">
            <dt>Necesita</dt><dd>{row.needs.map((need) => optionLabel(NEED_OPTIONS, need)).join(", ")}</dd>
            <dt>Para cuándo</dt><dd>{optionLabel(TIMELINE_OPTIONS, row.timeline)}{row.target_date ? ` · ${formatDate(row.target_date)}` : ""}</dd>
            <dt>Presupuesto</dt><dd>{optionLabel(BUDGET_OPTIONS, row.budget)}</dd>
            <dt>Sector</dt><dd>{optionLabel(SECTOR_OPTIONS, row.sector)}</dd>
            <dt>WhatsApp</dt><dd>+{row.whatsapp}</dd>
            <dt>Correo</dt><dd>{row.email ?? "—"}</dd>
            <dt>Origen</dt><dd>{row.source_plan ? `Plan ${row.source_plan}` : "Formulario"}{utm.length ? ` · ${utm.map(([key, value]) => `${key.replace("utm_", "")}: ${value}`).join(", ")}` : ""}</dd>
          </dl>
        </section>

        <aside className="admin-side">
          <section className="admin-card">
            <h2>Próximo seguimiento</h2>
            <form key={row.next_follow_up ?? "none"} action={setFollowUp} className="admin-inline-form">
              <input type="hidden" name="id" value={row.id} />
              <input type="date" name="next_follow_up" defaultValue={row.next_follow_up ?? ""} aria-label="Fecha de seguimiento" />
              <button type="submit" className="btn-outline">Guardar</button>
            </form>
            {row.next_follow_up ? <p className="admin-muted">Programado para el {formatDate(row.next_follow_up)}. Deja la fecha vacía para quitarlo.</p> : null}
          </section>

          <section className="admin-card">
            <h2>Historial</h2>
            <form action={addNote} className="admin-note-form">
              <input type="hidden" name="id" value={row.id} />
              <textarea name="body" rows={3} placeholder="Ej.: Hablamos por WhatsApp, le envío propuesta el viernes." required />
              <button type="submit" className="btn-outline">Agregar nota</button>
            </form>
            <ol className="admin-timeline">
              {((notes ?? []) as LeadNoteRow[]).map((note) => (
                <li key={note.id} className={`admin-timeline__item admin-timeline__item--${note.kind}`}>
                  <time dateTime={note.created_at}>{formatDateTime(note.created_at)}</time>
                  <p>{note.body}</p>
                </li>
              ))}
              <li className="admin-timeline__item admin-timeline__item--sistema">
                <time dateTime={row.created_at}>{formatDateTime(row.created_at)}</time>
                <p>Solicitud recibida desde el formulario.</p>
              </li>
            </ol>
          </section>
        </aside>
      </div>
    </article>
  );
}
