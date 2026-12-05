import { MonoIcon } from "@/components/icons";
import { Arrow } from "@/components/ui/Arrow";
import { SectionTag } from "@/components/ui/SectionTag";
import { PILLARS } from "@/content/landing";

/** 02 — Nuestro laboratorio */
export function Laboratory() {
  return (
    <section className="section dark" id="laboratorio">
      <div className="wrap">
        <SectionTag number="02">Nuestro laboratorio</SectionTag>
        <h2 className="title reveal">
          Génesis Lab <span className="title-sub">Laboratorio de Evolución Humana</span>
        </h2>
      </div>
      <div className="wrap split split-top">
        <figure className="media media-tall reveal">
          {/* TODO: reemplazar por la foto real del laboratorio (next/image) */}
          <div className="ph ph-lab">
            <MonoIcon />
            <span>Foto del laboratorio</span>
          </div>
        </figure>
        <div className="lab-copy">
          <p className="lead reveal">
            Un espacio dedicado a investigar, comprender y desarrollar herramientas que nos permitan
            participar conscientemente en nuestra propia evolución.
          </p>
          <p className="body reveal">
            Integramos conocimientos sobre el comportamiento humano, las emociones, los hábitos, la
            filosofía, el propósito y las prácticas contemplativas.
          </p>
          <div className="pillars">
            {PILLARS.map((pillar, i) => (
              <div key={pillar.title} className="pillar reveal">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </div>
            ))}
          </div>
          <a href="#metodo" className="link-arrow reveal">
            Conocé nuestra filosofía <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
