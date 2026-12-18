import Image from "next/image";

import type { CaseCover as Cover } from "../../../content/projects";

/** Cover illustration under the case study header. Not a production screenshot, so never part of "Screens". */
export default function CaseCover({ cover }: { readonly cover: Cover }) {
  return (
    <figure className="case-cover">
      <Image
        src={cover.src}
        alt={cover.alt}
        width={1344}
        height={756}
        sizes="(max-width: 760px) 100vw, 720px"
        priority
      />
      {cover.caption ? <figcaption>{cover.caption}</figcaption> : null}
    </figure>
  );
}
