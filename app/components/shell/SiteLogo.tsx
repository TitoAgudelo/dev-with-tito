import Link from "next/link";

export default function SiteLogo({ homeLabel }: { readonly homeLabel: string }) {
  return (
    <Link href="/" className="site-logo">
      <span className="site-logo__mark" aria-hidden="true">T/A</span>
      <span className="site-logo__name">Tito Agudelo</span>
      <span className="visually-hidden"> — {homeLabel}</span>
    </Link>
  );
}
