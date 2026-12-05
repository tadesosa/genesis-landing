import { StarIcon } from "@/components/icons";
import { SectionTag } from "@/components/ui/SectionTag";
import { STARTING_POINTS } from "@/content/landing";

/** 01 — El punto de partida */
export function StartingPoint() {
  return (
    <section className="section light" id="partida">
      <div className="wrap split">
        <div>
          <SectionTag number="01">El punto de partida</SectionTag>
          <h2 className="title reveal">
            ¿Estás viviendo la vida que <em>elegirías</em> vivir?
          </h2>
          <p className="lead reveal">
            Quizás sentís que estás haciendo todo lo que deberías hacer y, aun así, algo no termina
            de encajar.
          </p>
        </div>
        <div>
          <ul className="checklist">
            {STARTING_POINTS.map((item) => (
              <li key={item} className="reveal">
                <StarIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap">
        <p className="quote-big reveal">
          Quizás no necesitás cambiar toda tu vida. Quizás necesitás{" "}
          <em>comprender cómo la estás construyendo.</em>
        </p>
      </div>
    </section>
  );
}
