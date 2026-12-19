import Link from "next/link";
import type { ReactNode } from "react";
import { MonoIcon } from "@/components/icons";
import { Footer } from "@/components/layout/Footer";

/** Página de texto largo (Mi historia, legales): barra simple, contenido y footer. */
export function TextPage({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="textpage-bar">
        <Link href="/" className="nav-brand" aria-label="Frecuencia Forgen, inicio">
          <MonoIcon className="nav-mono" />
          <span className="nav-word">
            <small>Frecuencia</small>Forgen
          </span>
        </Link>
        <Link href="/" className="link-arrow">
          ← Volver al inicio
        </Link>
      </header>
      <main className="textpage">{children}</main>
      <Footer />
    </>
  );
}
