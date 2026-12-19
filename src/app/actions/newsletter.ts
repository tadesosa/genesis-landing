"use server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type NewsletterState =
  { kind: "idle" } | { kind: "ok"; text: string } | { kind: "error"; text: string };

/**
 * Guarda el mail en la tabla `suscriptores_forgen` de Supabase.
 * La clave pública solo puede insertar (RLS): no puede leer ni borrar mails.
 */
export async function subscribe(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  // Campo trampa: los bots lo completan, las personas no lo ven.
  if (String(formData.get("website") ?? "")) {
    return { kind: "ok", text: "Gracias. Pronto vas a recibir noticias del laboratorio." };
  }

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { kind: "error", text: "Revisá tu correo, parece que falta algo." };
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error("Newsletter: faltan SUPABASE_URL o SUPABASE_ANON_KEY");
    return { kind: "error", text: "No pudimos guardar tu correo. Probá de nuevo más tarde." };
  }

  try {
    const res = await fetch(`${url}/rest/v1/suscriptores_forgen`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ email, origen: "landing" }),
      cache: "no-store",
    });

    // 409 = ya estaba suscripto: para la persona es lo mismo.
    if (res.ok || res.status === 409) {
      return { kind: "ok", text: "Gracias. Pronto vas a recibir noticias del laboratorio." };
    }
    console.error("Newsletter: Supabase respondió", res.status, await res.text());
  } catch (err) {
    console.error("Newsletter: error de red", err);
  }
  return { kind: "error", text: "No pudimos guardar tu correo. Probá de nuevo más tarde." };
}
