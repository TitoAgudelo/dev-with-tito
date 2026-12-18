import Link from "next/link";

import Container from "../foundation/Container";

export default function ContactCTA({
  title = "Have a similar engineering problem?",
  description = "Share the context, constraints, and outcome you are working toward. I’ll respond with a direct next step.",
  action = "Start a conversation",
  secondary,
}: {
  readonly secondary?: { readonly href: string; readonly label: string };
  readonly action?: string;
  readonly title?: string;
  readonly description?: string;
}) {
  return (
    <section className="conversion-cta" aria-labelledby="conversion-heading">
      <Container>
        <div className="conversion-cta__inner">
          <div>
            <h2 id="conversion-heading" className="type-h2">{title}</h2>
            <p className="type-body">{description}</p>
          </div>
          <div className="conversion-cta__actions">
            <Link href="/contact" className="button-link button-link--primary">{action}</Link>
            {secondary ? <Link href={secondary.href} className="btn-outline">{secondary.label}</Link> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
