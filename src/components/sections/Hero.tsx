import Link from "next/link";
import { MonoIcon, StarIcon } from "@/components/icons";
import { Arrow } from "@/components/ui/Arrow";
import { SITE } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-pattern" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <MonoIcon className="hero-mono-bg" />

      <div className="hero-inner">
        <p className="eyebrow reveal">Un espacio para tu evolución</p>
        <h1 className="hero-title">
          <span className="line reveal">El arte de crearnos</span>
          <span className="line reveal">comienza cuando</span>
          <span className="line reveal">
            <em>aprendemos a observarnos.</em>
          </span>
        </h1>
        <p className="hero-sub reveal">
          Explorá cómo pensás, cómo sentís, cómo decidís y cómo construís tu experiencia. Descubrí
          nuevas maneras de vivirla.
        </p>
        <div className="hero-actions reveal">
          <Link href={SITE.testHref} className="btn btn-light">
            Comenzá tu experiencia <Arrow />
          </Link>
          <a href="#laboratorio" className="btn btn-ghost">
            Conocé nuestro laboratorio
          </a>
        </div>
      </div>

      <div className="hero-foot">
        <span>Autoconocimiento</span>
        <StarIcon className="dot-star" />
        <span>Conciencia</span>
        <StarIcon className="dot-star" />
        <span>Evolución</span>
      </div>
      <a href="#partida" className="scroll-cue" aria-label="Bajar a la siguiente sección">
        <span />
      </a>
    </section>
  );
}
