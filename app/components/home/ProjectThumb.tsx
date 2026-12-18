import type { SelectedWorkRow } from "../../../content/home";

export default function ProjectThumb({ row }: { readonly row: SelectedWorkRow }) {
  if (row.image) {
    // eslint-disable-next-line @next/next/no-img-element -- small local thumbnail
    return <img className="home-thumb" src={row.image.src} alt={row.image.alt} loading="lazy" width={416} height={272} />;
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
