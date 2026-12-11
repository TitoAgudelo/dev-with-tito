import { CheckCheck, Forward } from "lucide-react";
import type { ReactNode } from "react";

import { NEGOCIOS_COPY, PEOPLE, type ChatPerson } from "../../../content/negocios";

export type Speaker = keyof typeof PEOPLE | "tito";

export function Avatar({ speaker, size = "md" }: { readonly speaker: Speaker; readonly size?: "sm" | "md" | "lg" }) {
  if (speaker === "tito") {
    return <span className={`c-avatar c-avatar--${size} c-avatar--tito`} aria-hidden="true">TA</span>;
  }
  const person: ChatPerson = PEOPLE[speaker];
  return <span className={`c-avatar c-avatar--${size} n-tone-${person.color}`} aria-hidden="true">{person.initials}</span>;
}

interface MsgProps {
  readonly from: Speaker;
  readonly time: string;
  readonly children: ReactNode;
  /** First message of a run shows the tail, name and avatar. */
  readonly first?: boolean;
  readonly wide?: boolean;
  readonly flush?: boolean;
  readonly forwarded?: string;
  readonly reaction?: string;
  readonly className?: string;
}

/** One chat bubble. Tito writes on the right, the business owners on the left. */
export function Msg({ from, time, children, first = false, wide = false, flush = false, forwarded, reaction, className = "" }: MsgProps) {
  const mine = from === "tito";
  const person = mine ? null : PEOPLE[from];
  return (
    <div className={`c-row ${mine ? "c-row--out" : "c-row--in"}${first ? " c-row--first" : ""}`} data-reveal>
      {!mine ? <span className="c-row__avatar">{first ? <Avatar speaker={from} size="sm" /> : null}</span> : null}
      <div className={`c-msg${mine ? " c-msg--out" : " c-msg--in"}${first ? " c-msg--tail" : ""}${wide ? " c-msg--wide" : ""}${flush ? " c-msg--flush" : ""}${reaction ? " c-msg--reacted" : ""} ${className}`}>
        {first && person ? <p className={`c-msg__name n-tone-${person.color}`}>{person.name} <span>· {person.business}</span></p> : null}
        {forwarded ? <p className="c-msg__forwarded"><Forward size={13} aria-hidden="true" /> {forwarded}</p> : null}
        <div className="c-msg__body">{children}</div>
        <span className="c-msg__meta">
          {time}
          {mine ? <CheckCheck size={15} aria-label={NEGOCIOS_COPY.ui.read} className="c-msg__ticks" /> : null}
        </span>
        {reaction ? <span className="c-msg__reaction" aria-label={`${NEGOCIOS_COPY.ui.reaction} ${reaction}`}>{reaction}</span> : null}
      </div>
    </div>
  );
}

export function DateChip({ children }: { readonly children: ReactNode }) {
  return <div className="c-system" data-reveal><span className="c-system__chip">{children}</span></div>;
}

export function SystemNote({ children }: { readonly children: ReactNode }) {
  return <div className="c-system" data-reveal><p className="c-system__note">{children}</p></div>;
}

/** Visually separates the "chapters" and carries the anchor for the nav. */
export function Chapter({ id, label, children, hideHeading = false }: { readonly id: string; readonly label: string; readonly children: ReactNode; readonly hideHeading?: boolean }) {
  return (
    // The opening chapter holds the page's h1, so it is labelled without a heading of its own.
    <section id={id} className="c-chapter" {...(hideHeading ? { "aria-label": label } : { "aria-labelledby": `${id}-title` })}>
      {hideHeading ? null : <h2 id={`${id}-title`} className="visually-hidden">{label}</h2>}
      {children}
    </section>
  );
}
