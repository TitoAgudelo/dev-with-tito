import Link from "next/link";

import { HOME_COPY, selectedWork } from "../../../content/home";
import ProjectThumb from "./ProjectThumb";

export default function SelectedWork() {
  const { work } = HOME_COPY;
  return (
    <section className="home-section" data-nav-section="work" aria-labelledby="home-work-title">
      <div className="home-wrap">
        <div className="home-head">
          <div>
            <p className="log">{work.log}</p>
            <h2 id="home-work-title">{work.heading}</h2>
          </div>
          <Link className="home-more" href="/work">{work.all} →</Link>
        </div>
        <ol className="home-work">
          {selectedWork.map((row, index) => (
            <li key={row.id} className="home-row" data-reveal>
              <span className="home-row__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <ProjectThumb row={row} />
              <div className="home-row__body">
                <p className="home-row__org">{row.organization}</p>
                <h3><Link href={row.href}>{row.title}</Link></h3>
                <p className="home-row__outcome">{row.outcome}</p>
                <p className="home-row__context">{row.context}</p>
                <ul className="home-tags">{row.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </div>
              <span className="home-row__go" aria-hidden="true">↗</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
