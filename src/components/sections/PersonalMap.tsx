import Link from "next/link";
import { Radar } from "@/components/radar/Radar";
import { Arrow } from "@/components/ui/Arrow";
import { SectionTag } from "@/components/ui/SectionTag";
import { MAP_STEPS } from "@/content/landing";
import { SAMPLE_DIMENSIONS } from "@/content/radar";
import { SITE } from "@/content/site";

/** 03 — Tu primera experiencia (el test) */
export function PersonalMap() {
  return (
    <section className="section deep" id="mapa">
      <div className="pattern-band" aria-hidden="true" />
      <div className="wrap split split-center">
        <div className="radar-wrap reveal">
          <Radar
            dimensions={SAMPLE_DIMENSIONS}
            label="Ejemplo de mapa personal con diez dimensiones"
          />
        </div>
        <div>
          <SectionTag number="03">Tu primera experiencia</SectionTag>
          <h2 className="title reveal">
            ¿Cómo estás organizando <em>tu vida?</em>
          </h2>
          <h3 className="subtitle reveal">Mapa de tu Experiencia</h3>
          <p className="lead reveal">
            Explorá tus capacidades fundamentales, reconocé tus recursos y descubrí qué aspectos de
            tu vida necesitan mayor atención.
          </p>
          <ol className="map-steps reveal">
            {MAP_STEPS.map((step, i) => (
              <li key={step}>
                <b aria-hidden="true">{i + 1}</b>
                {step}
              </li>
            ))}
          </ol>
          <Link href={SITE.testHref} className="btn btn-light reveal">
            Descubrí tu mapa personal <Arrow />
          </Link>
          <p className="fine reveal">Herramienta de autoconocimiento · Gratuita · A tu ritmo</p>
        </div>
      </div>
    </section>
  );
}
