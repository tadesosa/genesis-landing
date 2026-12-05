import { MonoIcon } from "@/components/icons";
import { Arrow } from "@/components/ui/Arrow";
import { SectionTag } from "@/components/ui/SectionTag";

/** 07 — Detrás del proyecto */
export function About() {
  return (
    <section className="section dark" id="nosotros">
      <div className="wrap split split-center">
        <figure className="media media-portrait reveal">
          {/* TODO: reemplazar por el retrato real (next/image) */}
          <div className="ph ph-portrait">
            <MonoIcon />
            <span>Retrato natural · Blanco y negro</span>
          </div>
        </figure>
        <div>
          <SectionTag number="07">Detrás del proyecto</SectionTag>
          <h2 className="title reveal">
            También estoy aprendiendo <em>el arte de crearme.</em>
          </h2>
          <p className="lead reveal">
            Soy Facundo Gigli, consultor de evolución personal y creador de Génesis Lab.
          </p>
          <p className="body reveal">
            Este proyecto nace de mis propias preguntas, de las experiencias que atravesé y de mi
            deseo de comprender cómo funcionamos como seres humanos.
          </p>
          <p className="body reveal">
            No estoy acá para decirte cómo tenés que vivir. Estoy acá para compartir herramientas
            que te permitan descubrirlo por vos mismo.
          </p>
          <a href="#contacto" className="link-arrow reveal">
            Conocé mi historia <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
