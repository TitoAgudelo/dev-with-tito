"use client";

import { useActionState } from "react";

import { login, type LoginState } from "../actions";

const initial: LoginState = { error: null };

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form action={action} className="admin-login">
      <h1>Panel de clientes</h1>
      <label htmlFor="admin-password">Contraseña</label>
      <input id="admin-password" name="password" type="password" autoComplete="current-password" required autoFocus />
      <p className="admin-error" role="alert">{state.error ?? ""}</p>
      <button className="button-link button-link--primary" type="submit" disabled={pending}>
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
