import { visibleMetrics, type CaseMetric } from "../../../lib/case-metrics";

export default function ImpactMetrics({ metrics }: { readonly metrics: readonly CaseMetric[] }) {
  const visible = visibleMetrics(metrics, process.env.NODE_ENV === "production");
  if (visible.length === 0) return null;

  return (
    <dl className="case-metrics" aria-label="Impact metrics">
      {visible.map((metric) => (
        <div key={metric.label}>
          <dt>{metric.label}</dt>
          <dd>{metric.value}</dd>
          <dd>{metric.note}</dd>
        </div>
      ))}
    </dl>
  );
}
