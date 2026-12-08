import type { CaseDiagram } from "../../../content/projects";

const WIDTH = 360;
const BOX_HEIGHT = 44;
const ROW_GAP = 28;
const GAP = 8;

/** Layered, generic diagram: each row is a layer and data flows downward. */
export default function ArchitectureDiagram({ diagram }: { readonly diagram: CaseDiagram }) {
  const height = diagram.layers.length * (BOX_HEIGHT + ROW_GAP) - ROW_GAP + GAP * 2;

  return (
    <svg className="case-diagram" viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label={diagram.label}>
      <rect width={WIDTH} height={height} rx="12" fill="#090a20" />
      {diagram.layers.map((layer, row) => {
        const top = GAP + row * (BOX_HEIGHT + ROW_GAP);
        const boxWidth = (WIDTH - GAP * (layer.length + 1)) / layer.length;
        return (
          <g key={layer.join()}>
            {row > 0 ? (
              <path d={`M${WIDTH / 2} ${top - ROW_GAP + 4}v${ROW_GAP - 10}m-5 -6l5 6l5 -6`} fill="none" stroke="#a78bfa" strokeWidth="1.5" />
            ) : null}
            {layer.map((name, column) => {
              const left = GAP + column * (boxWidth + GAP);
              return (
                <g key={name}>
                  <rect x={left} y={top} width={boxWidth} height={BOX_HEIGHT} rx="8" fill="#171035" stroke="#7c3aed" />
                  <text x={left + boxWidth / 2} y={top + BOX_HEIGHT / 2 + 4} textAnchor="middle" fontSize="11" fill="#fafafa">{name}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
