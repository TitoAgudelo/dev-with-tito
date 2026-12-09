/** Findings the owner accepted. Each one is also written down in docs/site-audit-progress.md. */
const EXCEPTIONS = [
  {
    // A case study stage number sampled partway through the scroll-driven cross-fade.
    rule: "color-contrast",
    run: /^(home|contact) 768 no-preference$/,
    target: /\[data-case-stage="true"\]:nth-child\(\d+\) > span$/,
  },
];

/**
 * @typedef {{ tag: string, id: string, impact?: string | null, nodes: { target: string, summary?: string }[] }} Finding
 * @param {Finding[]} findings
 * @returns {{ violations: Finding[], known: Finding[] }} what still counts, and what was excepted
 */
export function splitKnownExceptions(findings) {
  const split = findings.map((finding) => {
    const accepted = (/** @type {{ target: string }} */ node) => EXCEPTIONS.some(
      (item) => item.rule === finding.id && item.run.test(finding.tag) && item.target.test(node.target),
    );
    return {
      blocking: { ...finding, nodes: finding.nodes.filter((node) => !accepted(node)) },
      excepted: { ...finding, nodes: finding.nodes.filter(accepted) },
    };
  });
  return {
    violations: split.map((item) => item.blocking).filter((finding) => finding.nodes.length > 0),
    known: split.map((item) => item.excepted).filter((finding) => finding.nodes.length > 0),
  };
}
