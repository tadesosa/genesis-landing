import { Arrow } from "@/components/ui/Arrow";
import { SectionTag } from "@/components/ui/SectionTag";
import { SITE } from "@/content/site";

/** 09 — Seguí explorando (podcast y 365 días) */
export function Podcast() {
  return (
    <section className="section deep" id="podcast">
      <div className="wrap">
        <SectionTag number="09">Seguí explorando</SectionTag>
      </div>
      <div className="wrap split split-center">
        <div>
          <h2 className="title reveal">
            Despertando al <em>Creador Interior.</em>
          </h2>
          <p className="lead reveal">
            Conversaciones, preguntas y reflexiones sobre lo que significa experimentar la vida
            siendo humanos.
          </p>
          <a
            href={SITE.podcast}
            className="btn btn-ghost reveal"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="play" aria-hidden="true" /> Explorar el podcast
          </a>
        </div>
        <div className="daily reveal">
          <p className="daily-k">365</p>
          <h3>días de conciencia.</h3>
          <p>Una reflexión diaria. Una nueva pregunta. Una oportunidad para observarnos.</p>
          <a href={SITE.instagram} className="link-arrow" target="_blank" rel="noopener noreferrer">
            {SITE.instagramHandle} <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
