import { formatPeriod, type ExperienceEntry } from "../../../content/career";

function ConcurrentBadge() {
  return <span className="career-badge">Concurrent</span>;
}

export default function CareerTimeline({
  entries,
  compact = false,
}: {
  readonly entries: readonly ExperienceEntry[];
  readonly compact?: boolean;
}) {
  const visibleEntries = compact ? entries.slice(0, 3) : entries;

  return (
    <ol className="career-timeline">
      {visibleEntries.map((entry) => (
        <li key={entry.id} className="career-entry">
          <p className="type-label">
            {entry.start ? <time dateTime={entry.start}>{formatPeriod(entry)}</time> : <span>{formatPeriod(entry)}</span>}
            {entry.concurrent ? <ConcurrentBadge /> : null}
          </p>
          <h3>{entry.role}</h3>
          {entry.organization ? <p>{entry.organization}</p> : null}
          {!compact ? (
            <ul>
              {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          ) : null}
          {!compact && entry.engagements ? (
            <ul className="career-engagements" aria-label="Engagements">
              {entry.engagements.map((item) => (
                <li key={item.id}>
                  <strong>{item.name}</strong> · {item.period}
                  {item.concurrent ? <ConcurrentBadge /> : null}
                  <span>{item.summary}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
