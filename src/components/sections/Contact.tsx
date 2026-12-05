import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { SectionTag } from "@/components/ui/SectionTag";

/** 10 — Sigamos en contacto (newsletter) */
export function Contact() {
  return (
    <section className="section light center" id="contacto">
      <div className="wrap narrow">
        <SectionTag number="10">Sigamos en contacto</SectionTag>
        <h2 className="title reveal">
          La evolución es una <em>experiencia compartida.</em>
        </h2>
        <p className="lead reveal">
          Recibí nuevas reflexiones, herramientas, experiencias y novedades de nuestro laboratorio.
        </p>
        <NewsletterForm />
      </div>
    </section>
  );
}
