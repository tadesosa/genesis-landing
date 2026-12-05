import { SectionTag } from "@/components/ui/SectionTag";
import { METHOD_STEPS } from "@/content/landing";

/** 05 — Nuestro método */
export function Method() {
  return (
    <section className="section dark" id="metodo">
      <div className="wrap split split-top">
        <div className="sticky-col">
          <SectionTag number="05">Nuestro método</SectionTag>
          <h2 className="title reveal">
            El proceso de <em>crearnos.</em>
          </h2>
          <p className="lead reveal">
            Cinco movimientos. Una nueva manera de relacionarnos con nuestra experiencia.
          </p>
        </div>
        <ol className="steps">
          {METHOD_STEPS.map((step, i) => (
            <li key={step.title} className="reveal">
              <span className="n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
