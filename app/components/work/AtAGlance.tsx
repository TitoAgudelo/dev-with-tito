import { getAtAGlance, type Project } from "../../../content/projects";

const LABELS = [
  ["problem", "Problem"],
  ["role", "My role"],
  ["built", "What I built"],
  ["result", "Result"],
] as const;

export default function AtAGlance({ project }: { readonly project: Project }) {
  const glance = getAtAGlance(project);
  return (
    <section className="at-a-glance" aria-labelledby="at-a-glance-title">
      <h2 id="at-a-glance-title" className="type-label">At a glance</h2>
      <dl>
        {LABELS.map(([key, label]) => (
          <div key={key}><dt>{label}</dt><dd>{glance[key]}</dd></div>
        ))}
      </dl>
    </section>
  );
}
