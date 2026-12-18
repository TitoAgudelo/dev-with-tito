import type { CaseDiagram } from "../../../content/projects";

/** Small architecture sketch used where there is no screenshot yet. */
export default function DiagramThumb({ diagram }: { readonly diagram: CaseDiagram }) {
  return (
    <div className="work-thumb" role="img" aria-label={diagram.label}>
      {diagram.layers.map((layer) => (
        <div key={layer.join()} className="work-thumb__layer">
          {layer.map((node) => <span key={node}>{node}</span>)}
        </div>
      ))}
    </div>
  );
}
