import Link from "next/link";

import { ABOUT_COPY } from "../../../content/about";
import { formatPeriod, type Engagement, type ExperienceEntry } from "../../../content/career";
import TagList from "../content/TagList";

/** Consecutive entries marked `concurrent` share a row, so overlapping roles sit side by side. */
function groupRows(entries: readonly ExperienceEntry[]): readonly (readonly ExperienceEntry[])[] {
  return entries.reduce<readonly (readonly ExperienceEntry[])[]>((rows, entry) => {
    const last = rows[rows.length - 1];
    if (entry.concurrent && last) return [...rows.slice(0, -1), [...last, entry]];
    return [...rows, [entry]];
  }, []);
}

const markerFor = (row: readonly ExperienceEntry[]): string => {
  const starts = row.flatMap(({ start }) => (start ? [start.slice(0, 4)] : []));
  return starts.length > 0 ? starts.sort()[0]! : ABOUT_COPY.timeline.now;
};

function CaseLink({ slug }: { readonly slug?: string }) {
  return slug ? <Link className="text-link" href={`/work/${slug}`}>{ABOUT_COPY.timeline.caseStudy} →</Link> : null;
}

function EngagementCard({ item }: { readonly item: Engagement }) {
  return (
    <li className="tl-engagement">
      <p className="tl-engagement__head"><strong>{item.name}</strong> <time>{item.period}</time>
        {item.concurrent ? <span className="career-badge">{ABOUT_COPY.timeline.concurrent}</span> : null}
      </p>
      <p>{item.summary}</p>
      {item.stack ? <TagList label={`${item.name} technologies`} items={item.stack} /> : null}
      <CaseLink slug={item.caseStudy} />
    </li>
  );
}

function Entry({ entry }: { readonly entry: ExperienceEntry }) {
  return (
    <article className="tl-entry" aria-labelledby={`tl-${entry.id}`}>
      <p className="type-label">
        {entry.start ? <time dateTime={entry.start}>{formatPeriod(entry)}</time> : <span>{formatPeriod(entry)}</span>}
        {entry.concurrent ? <span className="career-badge">{ABOUT_COPY.timeline.concurrent}</span> : null}
      </p>
      <h3 id={`tl-${entry.id}`}>{entry.role}</h3>
      {entry.organization ? <p className="tl-org">{entry.organization}</p> : null}
      <ul className="tl-highlights">{entry.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
      {entry.stack ? <TagList label={`${entry.role} technologies`} items={entry.stack} /> : null}
      <CaseLink slug={entry.caseStudy} />
      {entry.engagements ? (
        <>
          <h4 className="tl-sub">{ABOUT_COPY.timeline.engagements}</h4>
          <ul className="tl-engagements">{entry.engagements.map((item) => <EngagementCard key={item.id} item={item} />)}</ul>
          <Link className="text-link" href="/work">{ABOUT_COPY.timeline.moreWork} →</Link>
        </>
      ) : null}
    </article>
  );
}

export default function VisualTimeline({ entries }: { readonly entries: readonly ExperienceEntry[] }) {
  return (
    <ol className="tl">
      {groupRows(entries).map((row) => (
        <li key={row.map(({ id }) => id).join("+")} className="tl-row">
          <span className="tl-year">{markerFor(row)}</span>
          <div className={row.length > 1 ? "tl-items tl-items--concurrent" : "tl-items"}>
            {row.map((entry) => <Entry key={entry.id} entry={entry} />)}
          </div>
        </li>
      ))}
    </ol>
  );
}
