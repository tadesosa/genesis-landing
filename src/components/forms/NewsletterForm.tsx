"use client";

import { useState, type FormEvent } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = { kind: "idle" } | { kind: "ok"; text: string } | { kind: "error"; text: string };

/** Formulario de newsletter. Por ahora solo valida: todavía no hay backend. */
export function NewsletterForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!EMAIL_RE.test(email)) {
      setStatus({ kind: "error", text: "Revisá tu correo, parece que falta algo." });
      return;
    }
    // TODO: conectar con la herramienta de email (Mailchimp, Brevo, Supabase, etc.)
    setStatus({ kind: "ok", text: "Gracias. Pronto vas a recibir noticias del laboratorio." });
    form.reset();
  }

  const isError = status.kind === "error";

  return (
    <form className="newsletter reveal" noValidate onSubmit={handleSubmit}>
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
      />
      <button type="submit" className="btn btn-dark">
        Quiero formar parte
      </button>
      <p className={isError ? "form-msg err" : "form-msg"} id="form-msg" role="status">
        {status.kind === "idle" ? "" : status.text}
      </p>
    </form>
  );
}
