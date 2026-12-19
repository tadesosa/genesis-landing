"use client";

import { useActionState } from "react";
import { subscribe, type NewsletterState } from "@/app/actions/newsletter";

const INITIAL: NewsletterState = { kind: "idle" };

/** Formulario de newsletter: guarda el mail en Supabase con una Server Action. */
export function NewsletterForm() {
  const [status, action, pending] = useActionState(subscribe, INITIAL);
  const isError = status.kind === "error";

  return (
    <form className="newsletter reveal" noValidate action={action}>
      <label htmlFor="email" className="sr-only">
        Tu correo electrónico
      </label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="Tu correo electrónico"
        autoComplete="email"
        required
        aria-invalid={isError || undefined}
        aria-describedby="form-msg"
        key={status.kind === "ok" ? "sent" : "form"}
      />
      {/* Campo trampa para bots: oculto para las personas. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <button type="submit" className="btn btn-dark" disabled={pending}>
        {pending ? "Enviando…" : "Quiero formar parte"}
      </button>
      <p className={isError ? "form-msg err" : "form-msg"} id="form-msg" role="status">
        {status.kind === "idle" ? "" : status.text}
      </p>
    </form>
  );
}
