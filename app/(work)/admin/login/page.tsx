import { redirect } from "next/navigation";

import { isAdmin } from "../../../../lib/admin-auth";
import LoginForm from "./LoginForm";

export default async function AdminLoginRoute() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main id="main-content" className="admin-login-page">
      <LoginForm />
    </main>
  );
}
