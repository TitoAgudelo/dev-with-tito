import { requireAdmin } from "../../../../lib/admin-auth";
import { logout } from "../actions";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  await requireAdmin();
  return (
    <>
      <header className="admin-bar">
        <a href="/admin" className="admin-bar__brand">Clientes</a>
        <nav className="admin-bar__nav">
          <a href="/" target="_blank" rel="noopener">Ver sitio ↗</a>
          <form action={logout}><button type="submit">Salir</button></form>
        </nav>
      </header>
      <main id="main-content" className="admin-main">{children}</main>
    </>
  );
}
