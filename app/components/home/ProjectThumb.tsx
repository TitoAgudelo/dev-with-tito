import Image from "next/image";

import type { SelectedWorkRow } from "../../../content/home";

export default function ProjectThumb({ row }: { readonly row: SelectedWorkRow }) {
  if (row.image) {
    return (
      <Image
        className="home-thumb"
        src={row.image.src}
        alt={row.image.alt}
        width={672}
        height={378}
        sizes="(max-width: 760px) 100vw, 336px"
        loading="lazy"
      />
    );
  }
  return (
    <div className="home-thumb home-thumb--diagram" role="img" aria-label={row.diagram.label}>
      {row.diagram.layers.map((layer) => (
        <div key={layer.join()} className="home-thumb__layer">
          {layer.map((node) => <span key={node}>{node}</span>)}
        </div>
      ))}
    </div>
  );
}
