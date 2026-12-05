import { StarIcon } from "@/components/icons";
import { Arrow } from "@/components/ui/Arrow";
import { SectionTag } from "@/components/ui/SectionTag";

/** 06 — Nuestra biblioteca (libro "El Arte de Crearnos") */
export function Library() {
  return (
    <section className="section light" id="biblioteca">
      <div className="wrap split split-center">
        <div className="book-stage reveal" aria-hidden="true">
          <div className="book">
            <div className="book-cover">
              <p className="book-brand">Frecuencia Forgen</p>
              <p className="book-title">
                El Arte
                <br />
                de Crearnos
              </p>
              <StarIcon className="book-star" />
              <p className="book-meta">
                30 experiencias<small>para encontrarte con vos</small>
              </p>
            </div>
          </div>
          <div className="book-shadow" />
        </div>
        <div>
          <SectionTag number="06">Nuestra biblioteca</SectionTag>
          <h2 className="title reveal">
            El Arte de <em>Crearnos</em>
          </h2>
          <p className="lead italic reveal">
            Un libro teórico y práctico donde creamos el personaje con el cual querés experimentar
            tu vida.
          </p>
          <p className="body reveal">
            30 experiencias. 15 minutos diarios. Un recorrido para observarte, comprenderte y
            participar conscientemente en la creación de tu vida.
          </p>
          <div className="actions-col reveal">
            <a href="#contacto" className="btn btn-dark">
              Descubrir el libro
            </a>
            <a href="#contacto" className="link-arrow">
              Leer una experiencia de muestra <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
