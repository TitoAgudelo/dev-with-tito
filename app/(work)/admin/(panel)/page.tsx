import { BUDGET_OPTIONS, NEED_OPTIONS, optionLabel } from "../../../../content/solicitud";
import { bogotaToday, formatDate, timeAgo } from "../../../../lib/admin-format";
import { CLOSED_STATUSES, LEAD_STATUSES, OPEN_STATUSES, PROJECT_STATUSES, type LeadRow, type LeadStatus } from "../../../../lib/leads";
import { getSupabaseAdmin } from "../../../../lib/supabase-admin";

const VIEWS = {
  activas: { label: "Por cerrar", statuses: OPEN_STATUSES },
  proyectos: { label: "Proyectos", statuses: PROJECT_STATUSES },
  cerradas: { label: "Cerradas", statuses: CLOSED_STATUSES },
  todas: { label: "Todas", statuses: LEAD_STATUSES.map((status) => status.id) as LeadStatus[] },
} as const;

type View = keyof typeof VIEWS;

const statusLabel = (id: string) => LEAD_STATUSES.find((status) => status.id === id)?.label ?? id;

export default async function AdminInbox({ searchParams }: { readonly searchParams: Promise<{ vista?: string }> }) {
  const { vista } = await searchParams;
  const view: View = vista && vista in VIEWS ? (vista as View) : "activas";

  const { data, error } = await getSupabaseAdmin()
    .from("leads")
    .select("id, created_at, name, business_name, needs, budget, status, next_follow_up, whatsapp")
    .order("created_at", { ascending: false })
    .limit(500);

  if (error) return <p className="admin-error">No pude cargar las solicitudes: {error.message}</p>;

  const leads = (data ?? []) as Pick<LeadRow, "id" | "created_at" | "name" | "business_name" | "needs" | "budget" | "status" | "next_follow_up" | "whatsapp">[];
  const today = bogotaToday();
  const due = leads.filter((lead) => lead.next_follow_up && lead.next_follow_up <= today && !CLOSED_STATUSES.includes(lead.status));
  const counts = Object.fromEntries(LEAD_STATUSES.map((status) => [status.id, leads.filter((lead) => lead.status === status.id).length]));
  const visible = leads.filter((lead) => (VIEWS[view].statuses as readonly string[]).includes(lead.status));

  return (
    <>
      <section className="admin-stats" aria-label="Resumen">
        {LEAD_STATUSES.map((status) => (
          <div key={status.id} className={`admin-stat admin-stat--${status.id}`}>
            <strong>{counts[status.id]}</strong>
            <span>{status.label}</span>
          </div>
        ))}
      </section>

      {due.length > 0 ? (
        <section className="admin-due" aria-labelledby="due-title">
          <h2 id="due-title">Seguimientos para hoy ({due.length})</h2>
          <ul>
            {due.map((lead) => (
              <li key={lead.id}>
                <a href={`/admin/solicitudes/${lead.id}`}>{lead.business_name ?? lead.name}</a>
                <span>{lead.next_follow_up! < today ? `vencido desde ${formatDate(lead.next_follow_up!)}` : "hoy"}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <nav className="admin-tabs" aria-label="Vistas">
        {(Object.keys(VIEWS) as View[]).map((key) => (
          <a key={key} href={`/admin?vista=${key}`} aria-current={key === view ? "page" : undefined}>
            {VIEWS[key].label}
            <span>{leads.filter((lead) => (VIEWS[key].statuses as readonly string[]).includes(lead.status)).length}</span>
          </a>
        ))}
      </nav>

      {visible.length === 0 ? (
        <p className="admin-empty">No hay solicitudes en esta vista.</p>
      ) : (
        <ul className="admin-list">
          {visible.map((lead) => (
            <li key={lead.id}>
              <a href={`/admin/solicitudes/${lead.id}`} className="admin-row">
                <span className="admin-row__who">
                  <strong>{lead.business_name ?? lead.name}</strong>
                  <small>{lead.business_name ? lead.name : `+${lead.whatsapp}`}</small>
                </span>
                <span className="admin-row__needs">
                  {lead.needs.map((need) => <span key={need} className="admin-tag">{optionLabel(NEED_OPTIONS, need)}</span>)}
                </span>
                <span className="admin-row__budget">{optionLabel(BUDGET_OPTIONS, lead.budget)}</span>
                <span className={`admin-pill admin-pill--${lead.status}`}>{statusLabel(lead.status)}</span>
                <span className="admin-row__when">{timeAgo(lead.created_at)}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
