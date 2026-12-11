import assert from "node:assert/strict";
import test from "node:test";

import { createLeadHandler } from "../lib/lead-handler";
import { normalizeWhatsapp, validateLeadInput, type LeadInsert } from "../lib/leads";

const NOW = new Date("2026-12-10T15:00:00Z");

const valid = {
  needs: ["web", "ia", "web", "inventado"],
  description: "Quiero vender empanadas por internet",
  timeline: "pronto",
  targetDate: "2027-01-15",
  budget: "2_5m",
  businessName: "Mordisco",
  sector: "comida",
  name: "Ana Pérez",
  whatsapp: "300 123 4567",
  email: "ana@example.com",
  consent: true,
  website: "",
  utm: { utm_source: "instagram", evil: "x" },
};

test("normalizes Colombian mobiles and rejects garbage", () => {
  assert.equal(normalizeWhatsapp("300 123 4567"), "573001234567");
  assert.equal(normalizeWhatsapp("+57 301 202 2984"), "573012022984");
  assert.equal(normalizeWhatsapp("123"), null);
});

test("accepts a complete request and cleans it", () => {
  const result = validateLeadInput(valid, NOW);
  assert.ok(result.ok);
  assert.deepEqual(result.lead.needs, ["web", "ia"]);
  assert.equal(result.lead.whatsapp, "573001234567");
  assert.deepEqual(result.lead.utm, { utm_source: "instagram" });
  assert.equal(result.lead.consent_at, NOW.toISOString());
});

test("rejects missing consent, needs, past dates and honeypot", () => {
  assert.equal(validateLeadInput({ ...valid, consent: false }, NOW).ok, false);
  assert.equal(validateLeadInput({ ...valid, needs: [] }, NOW).ok, false);
  assert.equal(validateLeadInput({ ...valid, targetDate: "2026-12-01" }, NOW).ok, false);
  assert.equal(validateLeadInput({ ...valid, targetDate: "2026-02-31" }, NOW).ok, false);
  assert.equal(validateLeadInput({ ...valid, website: "spam.com" }, NOW).ok, false);
});

test("handler stores the lead and still succeeds when email fails", async () => {
  const stored: LeadInsert[] = [];
  const handler = createLeadHandler({
    insertLead: async (lead) => {
      stored.push(lead);
      return { id: "00000000-0000-0000-0000-000000000000" };
    },
    sendEmail: async () => {
      throw new Error("resend down");
    },
    logger: { error: () => {} },
    now: () => NOW,
  });
  const response = await handler(new Request("http://x/api/leads", { method: "POST", body: JSON.stringify(valid) }));
  assert.equal(response.status, 200);
  assert.equal(stored.length, 1);
});

test("handler returns 502 when the database fails", async () => {
  const handler = createLeadHandler({
    insertLead: async () => {
      throw new Error("db down");
    },
    logger: { error: () => {} },
    now: () => NOW,
  });
  const response = await handler(new Request("http://x/api/leads", { method: "POST", body: JSON.stringify(valid) }));
  assert.equal(response.status, 502);
});
