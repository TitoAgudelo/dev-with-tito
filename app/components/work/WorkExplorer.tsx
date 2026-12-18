"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import type { CaseCover, CaseDiagram, ProjectKind } from "../../../content/projects";
import TagList from "../content/TagList";
import DiagramThumb from "./DiagramThumb";

export interface FeaturedItem {
  readonly slug: string;
  readonly organization: string;
  readonly title: string;
  readonly impact: string;
  readonly kinds: readonly ProjectKind[];
  readonly tags: readonly string[];
  readonly own: boolean;
  readonly diagram: CaseDiagram;
  readonly cover?: Pick<CaseCover, "small" | "alt">;
}

export interface CompactItem {
  readonly id: string;
  readonly organization: string;
  readonly title: string;
  readonly summary: string;
  readonly kinds: readonly ProjectKind[];
  readonly tags: readonly string[];
  readonly period?: string;
}

export interface FilterOption {
  readonly id: "all" | ProjectKind;
  readonly label: string;
}

interface WorkExplorerProps {
  readonly featured: readonly FeaturedItem[];
  readonly compact: readonly CompactItem[];
  readonly filters: readonly FilterOption[];
  readonly copy: {
    readonly filterLabel: string;
    readonly featuredHeading: string;
    readonly compactHeading: string;
    readonly compactIntro: string;
    readonly caseStudyAction: string;
    readonly ownProduct: string;
    readonly showing: string;
    readonly projectOne: string;
    readonly projectMany: string;
  };
}

const matches = (kinds: readonly ProjectKind[], filter: string) => filter === "all" || kinds.some((kind) => kind === filter);

/**
 * Filter chips for /work. Without JavaScript every project stays visible; with it the
 * chip updates `?filter=` so a filtered view can be shared.
 */
export default function WorkExplorer({ featured, compact, filters, copy }: WorkExplorerProps) {
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("filter");
    if (requested && filters.some(({ id }) => id === requested)) setFilter(requested);
  }, [filters]);

  const choose = (id: string) => {
    setFilter(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("filter");
    else url.searchParams.set("filter", id);
    window.history.replaceState(null, "", url);
  };

  const shownFeatured = featured.filter(({ kinds }) => matches(kinds, filter));
  const shownCompact = compact.filter(({ kinds }) => matches(kinds, filter));
  const total = shownFeatured.length + shownCompact.length;

  return (
    <div className="work-explorer">
      <div className="work-filters" role="group" aria-label={copy.filterLabel}>
        {filters.map(({ id, label }) => (
          <Link
            key={id}
            href={id === "all" ? "/work" : `/work?filter=${id}`}
            scroll={false}
            className="work-chip"
            aria-current={filter === id ? "true" : undefined}
            onClick={(event) => {
              event.preventDefault();
              choose(id);
            }}
          >
            {label}
          </Link>
        ))}
      </div>
      <p className="work-count" role="status">{`${copy.showing} ${total} ${total === 1 ? copy.projectOne : copy.projectMany}`}</p>

      {shownFeatured.length > 0 ? (
        <section aria-labelledby="work-featured-title">
          <h2 id="work-featured-title" className="work-heading">{copy.featuredHeading}</h2>
          <ol className="work-featured">
            {shownFeatured.map((item, index) => (
              <li key={item.slug} className="work-feature">
                <Link href={`/work/${item.slug}`} className="work-feature__link">
                  {item.cover ? (
                    <Image className="work-cover" src={item.cover.small} alt={item.cover.alt} width={672} height={378} sizes="(max-width: 760px) 100vw, 17rem" />
                  ) : (
                    <DiagramThumb diagram={item.diagram} />
                  )}
                  <span className="work-feature__body">
                    <span className="work-feature__org"><span aria-hidden="true">{String(index + 1).padStart(2, "0")} · </span>{item.organization}{item.own ? ` · ${copy.ownProduct}` : ""}</span>
                    <span className="work-feature__title">{item.title}</span>
                    <span className="work-feature__impact">{item.impact}</span>
                    <TagList label={`${item.title} technologies`} items={item.tags} />
                    <span className="work-feature__action" aria-hidden="true">{copy.caseStudyAction} →</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {shownCompact.length > 0 ? (
        <section aria-labelledby="work-compact-title">
          <h2 id="work-compact-title" className="work-heading">{copy.compactHeading}</h2>
          <p className="work-intro">{copy.compactIntro}</p>
          <ul className="work-compact">
            {shownCompact.map((item) => (
              <li key={item.id} className="work-card">
                <p className="work-card__org">{item.organization}{item.period ? ` · ${item.period}` : ""}</p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <TagList label={`${item.organization} technology highlights`} items={item.tags} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
