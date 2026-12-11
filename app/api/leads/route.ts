import { Resend } from "resend";

import { createLeadHandler } from "../../../lib/lead-handler";
import { getSupabaseAdmin } from "../../../lib/supabase-admin";

export const dynamic = "force-dynamic";

export const POST = createLeadHandler({
  insertLead: async (lead) => {
    const { data, error } = await getSupabaseAdmin().from("leads").insert(lead).select("id").single();
    if (error || !data) throw new Error(error?.message ?? "insert returned no row");
    return { id: data.id as string };
  },
  sendEmail: process.env.RESEND_API_KEY
    ? async (payload) => {
      const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send(payload);
      if (error) throw new Error(error.message);
    }
    : undefined,
});
