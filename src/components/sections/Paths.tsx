import Image from "next/image";
import { SectionTag } from "@/components/ui/SectionTag";
import { SERVICES } from "@/content/landing";

/** 04 — Elegí tu camino (servicios) */
export function Paths() {
  return (
    <section className="section light" id="caminos">
      <div className="wrap">
        <SectionTag number="04">Elegí tu camino</SectionTag>
        <div className="head-row">
          <h2 className="title reveal">
            Cada proceso es <em>único.</em>
          </h2>
          <p className="lead reveal">
            Encontrá la experiencia que mejor acompañe el momento de vida que estás atravesando.
          </p>
        </div>
        <div className="cards">
          {SERVICES.map((service, i) => (
            <a
              key={service.title}
              href={service.href}
              className="card reveal"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"image" in service ? (
                <div className="card-media card-photo">
                  <Image src={service.image} alt="" fill sizes="(max-width: 900px) 100vw, 25vw" />
                </div>
              ) : (
                <div className={`card-media ph ph-${service.tone}`} aria-hidden="true">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </div>
              )}
              <div className="card-body">
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <span className="card-link">
                  {service.cta} <i aria-hidden="true">→</i>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
