/**
 * Renders the parts of Ask Tito's documents that state dates, roles and education.
 * The rest of each file is hand-written narrative and is left untouched.
 */
import { experience, formatPeriod, type ExperienceEntry } from "../content/career";
import { profile } from "../content/profile";
import { education, infrastructureAsCode, otherTools, skills } from "../content/resume";

export interface SyncedBlock {
  readonly file: string;
  readonly id: string;
  readonly body: string;
}

function renderEntry(entry: ExperienceEntry): string {
  const heading = [entry.role, entry.organization].filter(Boolean).join(" — ");
  const period = `**Period:** ${formatPeriod(entry)}${entry.concurrent ? " (concurrent)" : ""}`;
  const highlights = entry.highlights.map((item) => `- ${item}`);
  const engagements = (entry.engagements ?? []).map(
    (item) => `- ${item.name} (${item.period}${item.concurrent ? ", concurrent" : ""}): ${item.summary}`,
  );

  return [
    `### ${heading}`,
    "",
    period,
    "",
    ...highlights,
    ...(engagements.length > 0 ? ["", "Engagements in this period:", "", ...engagements] : []),
  ].join("\n");
}

function renderTimeline(): string {
  return experience.map(renderEntry).join("\n\n");
}

function renderCurrentRole(): string {
  const latest = experience.find((entry) => entry.end && !entry.concurrent);
  if (!latest) throw new Error("The timeline has no completed role");
  return `Tito's current role is: ${profile.currentRole}. He is still active with Toptal: he has freelanced through Toptal since 2016, and that is ongoing. The timeline's 01/2016 – 12/2025 freelance entry is his past freelance history. His most recent role was ${latest.role} at ${latest.organization}, ${formatPeriod(latest)}. That role has ended.`;
}

function renderTools(): string {
  const lines = [...skills.lines, `Also used: ${otherTools.join(", ")}`, infrastructureAsCode];
  return lines.map((line) => `- ${line}`).join("\n");
}

export function syncedBlocks(): readonly SyncedBlock[] {
  return [
    { file: "data/skills.md", id: "tools", body: renderTools() },
    { file: "data/experience.md", id: "current-role", body: renderCurrentRole() },
    { file: "data/experience.md", id: "timeline", body: renderTimeline() },
    { file: "data/resume.md", id: "timeline", body: renderTimeline() },
    { file: "data/resume.md", id: "education", body: education.lines.map((line) => `- ${line}`).join("\n") },
  ];
}

export function applyBlock(text: string, { id, body }: SyncedBlock): string {
  const pattern = new RegExp(`(<!-- sync:${id} -->\\n)[\\s\\S]*?(<!-- /sync:${id} -->)`);
  if (!pattern.test(text)) throw new Error(`Missing sync markers for "${id}"`);
  return text.replace(pattern, (_match, open: string, close: string) => `${open}${body}\n${close}`);
}
