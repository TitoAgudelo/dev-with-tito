import Link from "next/link";

import { HOME_COPY } from "../../../content/home";
import LocalTime from "./LocalTime";

/** `impact` is the hero's "Explore the system" target. */
export default function AboutSection() {
  const { about, availability } = HOME_COPY;
  return (
    <section id="impact" className="home-section" aria-labelledby="home-about-title">
      <div className="home-wrap home-about" data-reveal>
        <div>
          <LocalTime />
          <h2 id="home-about-title">{about.heading}</h2>
          <p className="home-about__text">{about.paragraph}</p>
          <p className="home-about__how">{about.howIWork}</p>
          <Link className="home-more" href="/about">{about.more} →</Link>
        </div>
        <div className="home-facts">
          <p className="availability"><span className="home-dot" aria-hidden="true" />{availability}</p>
          <ul>
            {about.facts.map((fact) => <li key={fact.value}><b>{fact.value}</b><span>{fact.label}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
