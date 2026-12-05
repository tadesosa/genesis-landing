import type { Metadata } from "next";
import Link from "next/link";
import { StarIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Mapa de tu Experiencia",
  description: "Muy pronto vas a poder descubrir tu mapa personal en Génesis Lab.",
};

/** Placeholder del test (Fase 2). */
export default function TestPage() {
  return (
    <main className="soon">
      <div>
        <StarIcon className="soon-star" />
        <p className="tag">03 — Tu primera experiencia</p>
        <h1 className="title">
          Mapa de tu <em>Experiencia</em>
        </h1>
        <p className="lead">
          Estamos terminando de afinar las preguntas. Muy pronto vas a poder descubrir tu mapa
          personal acá.
        </p>
        <Link href="/" className="btn btn-ghost">
          ← Volver al inicio
        </Link>
      </div>
    </main>
  );
}
