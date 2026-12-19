import { StarIcon } from "@/components/icons";
import { SectionTag } from "@/components/ui/SectionTag";
import { TESTIMONIALS } from "@/content/landing";

/** 08 — Experiencias reales */
export function Testimonials() {
  return (
    <section className="section light" id="historias">
      <div className="wrap">
        <SectionTag number="08">Experiencias reales</SectionTag>
        <div className="head-row">
          <h2 className="title reveal">
            Historias de <em>evolución.</em>
          </h2>
          <p className="lead reveal">
            Personas que decidieron regalarse un espacio para comprenderse y construir nuevas
            posibilidades.
          </p>
        </div>
        <div className="testis">
          {TESTIMONIALS.map((t) => (
            <figure key={t.quote} className="testi reveal">
              <StarIcon className="testi-star" />
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">
                  <StarIcon />
                </span>
                <div>
                  <b>Consultante</b>
                  <small>{t.detail}</small>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
