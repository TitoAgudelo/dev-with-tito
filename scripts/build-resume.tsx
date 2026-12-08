import path from "node:path";

import { Document, Link, Page, StyleSheet, Text, View, renderToFile } from "@react-pdf/renderer";
import React from "react";

import { formatPeriod, type ExperienceEntry } from "../content/career";
import { buildResume, resumeFingerprint } from "../content/resume";
import { siteConfig } from "../content/site";

const ink = "#1c1b22";
const muted = "#55535f";
const accent = "#5b21b6";

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: "Helvetica", fontSize: 9.5, lineHeight: 1.45, color: ink },
  name: { fontFamily: "Helvetica-Bold", fontSize: 22, lineHeight: 1.2 },
  title: { fontSize: 12, color: accent, marginBottom: 6 },
  contacts: { flexDirection: "row", flexWrap: "wrap", color: muted },
  contact: { marginRight: 12 },
  link: { color: muted, textDecoration: "none" },
  heading: {
    fontFamily: "Helvetica-Bold",
    fontSize: 11,
    color: accent,
    borderBottomWidth: 1,
    borderBottomColor: accent,
    marginTop: 14,
    marginBottom: 6,
    paddingBottom: 2,
  },
  entry: { marginBottom: 8 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  role: { fontFamily: "Helvetica-Bold", maxWidth: 380 },
  period: { color: muted },
  organization: { color: muted },
  bullet: { marginLeft: 8 },
});

function Experience({ entry }: { readonly entry: ExperienceEntry }) {
  return (
    <View style={styles.entry} wrap={false}>
      <View style={styles.row}>
        <Text style={styles.role}>{entry.role}</Text>
        <Text style={styles.period}>
          {formatPeriod(entry)}
          {entry.concurrent ? " · Concurrent" : ""}
        </Text>
      </View>
      {entry.organization ? <Text style={styles.organization}>{entry.organization}</Text> : null}
      {entry.highlights.map((item) => (
        <Text key={item} style={styles.bullet}>• {item}</Text>
      ))}
      {entry.engagements?.map((item) => (
        <Text key={item.id} style={styles.bullet}>
          • {item.name} ({item.period}{item.concurrent ? ", concurrent" : ""}): {item.summary}
        </Text>
      ))}
    </View>
  );
}

function ResumeDocument() {
  const resume = buildResume();
  return (
    <Document
      title={`${resume.name} — Résumé`}
      author={resume.name}
      keywords={resumeFingerprint()}
      language="en"
    >
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.name}>{resume.name}</Text>
        <Text style={styles.title}>{resume.title} · {resume.location}</Text>
        <View style={styles.contacts}>
          {resume.contacts.map((contact) => (
            <Link key={contact.label} src={contact.href} style={[styles.contact, styles.link]}>
              {contact.text}
            </Link>
          ))}
        </View>

        <Text style={styles.heading}>Summary</Text>
        <Text>{resume.summary}</Text>

        <Text style={styles.heading}>Experience</Text>
        {resume.experience.map((entry) => <Experience key={entry.id} entry={entry} />)}

        {resume.sections.map((section) => (
          <View key={section.title} wrap={false}>
            <Text style={styles.heading}>{section.title}</Text>
            {section.lines.map((line) => <Text key={line}>{line}</Text>)}
          </View>
        ))}
      </Page>
    </Document>
  );
}

const target = path.join(process.cwd(), "public", siteConfig.resume.url);

renderToFile(<ResumeDocument />, target)
  .then(() => process.stdout.write(`wrote ${target}\n`))
  .catch((error: unknown) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
