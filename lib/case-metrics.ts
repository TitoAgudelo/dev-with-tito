export interface CaseMetric {
  /** Omitted until the owner supplies a number. */
  readonly value?: string;
  readonly label: string;
  readonly note: string;
}

export type VisibleMetric = Required<CaseMetric>;

/** Unfilled metrics appear as TODOs while developing and never in production. */
export function visibleMetrics(metrics: readonly CaseMetric[], isProduction: boolean): readonly VisibleMetric[] {
  return metrics.flatMap((metric) => {
    if (metric.value) return [{ ...metric, value: metric.value }];
    return isProduction ? [] : [{ ...metric, value: `[[TODO: ${metric.label}]]` }];
  });
}
