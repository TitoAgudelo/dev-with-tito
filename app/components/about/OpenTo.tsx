import Link from "next/link";

import { ABOUT_COPY } from "../../../content/about";
import { siteConfig } from "../../../content/site";

export default function OpenTo() {
  const { openTo } = ABOUT_COPY;
  return (
    <section className="open-to" aria-labelledby="open-to-title">
      <p className="availability"><span className="availability__dot" aria-hidden="true" />{openTo.availability}</p>
      <p className="type-label">{openTo.eyebrow}</p>
      <h2 id="open-to-title" className="type-h2">{openTo.heading}</h2>
      <ul>{openTo.items.map((item) => <li key={item}>{item}</li>)}</ul>
      <div className="open-to__actions">
        <Link href="/contact" className="button-link button-link--primary">{openTo.contact}</Link>
        <Link href={siteConfig.resume.url} className="btn-outline">{openTo.resume}</Link>
      </div>
    </section>
  );
}
