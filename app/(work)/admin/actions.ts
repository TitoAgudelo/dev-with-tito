"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { ADMIN_COOKIE, createSessionToken, passwordMatches, requireAdmin } from "../../../lib/admin-auth";
import { CLOSED_STATUSES, LEAD_STATUSES, isLeadStatus } from "../../../lib/leads";
import { getSupabaseAdmin } from "../../../lib/supabase-admin";

export interface LoginState {
  readonly error: string | null;
}

export async function login(_state: LoginState, formData: FormData): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { error: "Contraseña incorrecta." };
  }
  const { token, expires } = createSessionToken();
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

const uuid = (value: FormDataEntryValue | null): string => {
  const id = String(value ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("id inválido");
  return id;
};

export async function updateStatus(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = uuid(formData.get("id"));
  const status = formData.get("status");
  if (!isLeadStatus(status)) throw new Error("estado inválido");

  const supabase = getSupabaseAdmin();
  const { data: current } = await supabase.from("leads").select("status").eq("id", id).single();
  if (current?.status === status) return;

  const closed = CLOSED_STATUSES.includes(status);
  const { error } = await supabase
    .from("leads")
    .update({ status, closed_at: closed ? new Date().toISOString() : null, ...(closed ? { next_follow_up: null } : {}) })
    .eq("id", id);
  if (error) throw new Error(error.message);

  const label = (value: string | undefined) => LEAD_STATUSES.find((item) => item.id === value)?.label ?? value ?? "—";
  await supabase.from("lead_notes").insert({ lead_id: id, kind: "estado", body: `${label(current?.status)} → ${label(status)}` });

  revalidatePath("/admin");
  revalidatePath(`/admin/solicitudes/${id}`);
}

export async function setFollowUp(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = uuid(formData.get("id"));
  const raw = String(formData.get("next_follow_up") ?? "");
  const value = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : null;
  const { error } = await getSupabaseAdmin().from("leads").update({ next_follow_up: value }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
  revalidatePath(`/admin/solicitudes/${id}`);
}

export async function addNote(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = uuid(formData.get("id"));
  const body = String(formData.get("body") ?? "").trim().slice(0, 4000);
  if (!body) return;
  const { error } = await getSupabaseAdmin().from("lead_notes").insert({ lead_id: id, kind: "nota", body });
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/solicitudes/${id}`);
}
