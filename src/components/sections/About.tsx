import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { SectionTag } from "@/components/ui/SectionTag";

/** 07 — Detrás del proyecto */
export function About() {
  return (
    <section className="section dark" id="nosotros">
      <div className="wrap split split-center">
        <figure className="media media-portrait media-photo reveal">
          <Image
            src="/media/facundo-retrato.jpg"
            alt="Retrato en blanco y negro de Facundo Gigli frente al mar"
            fill
            sizes="(max-width: 900px) 100vw, 520px"
          />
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
          <Link href="/historia" className="link-arrow reveal">
            Conocé mi historia <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
