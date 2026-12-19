import Image from "next/image";
import { Arrow } from "@/components/ui/Arrow";
import { SectionTag } from "@/components/ui/SectionTag";
import { BOOK } from "@/content/site";

/** 06 — Nuestra biblioteca (libro "El Arte de Observarnos") */
export function Library() {
  return (
    <section className="section light" id="biblioteca">
      <div className="wrap split split-center">
        <div className="book-stage reveal">
          <div className="book">
            <div className="book-cover book-cover-photo">
              <Image
                src={BOOK.cover}
                alt={`Portada del libro ${BOOK.title}`}
                fill
                sizes="(max-width: 900px) 78vw, 340px"
              />
            </div>
          </div>
          <div className="book-shadow" aria-hidden="true" />
        </div>
        <div>
          <SectionTag number="06">Nuestra biblioteca</SectionTag>
          <h2 className="title reveal">
            El Arte de <em>Observarnos</em>
          </h2>
          <p className="lead italic reveal">
            21 experiencias para encontrarte con vos. Colección {BOOK.collection}.
          </p>
          <p className="body reveal">
            Un recorrido teórico y práctico para observarte, comprenderte y participar
            conscientemente en la creación de tu vida.
          </p>
          <div className="actions-col reveal">
            <a href={BOOK.buy} className="btn btn-dark" target="_blank" rel="noopener noreferrer">
              Quiero el libro completo
            </a>
            <a href={BOOK.sample} className="link-arrow" target="_blank" rel="noopener noreferrer">
              Leer la experiencia 01 gratis <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
