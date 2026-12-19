import type { Metadata } from "next";
import { TextPage } from "@/components/layout/TextPage";

export const metadata: Metadata = {
  title: "Alcance, privacidad y compromiso ético",
  description:
    "Qué es Frecuencia Forgen, el alcance de sus herramientas y servicios, cómo cuidamos tu información y nuestro compromiso ético.",
};

export default function LegalesPage() {
  return (
    <TextPage>
      <article className="wrap narrow">
        <p className="tag">Frecuencia Forgen — El arte de vivir</p>
        <h1 className="title">
          Alcance, privacidad y <em>compromiso ético.</em>
        </h1>

        <section className="textpage-block" id="espacio">
          <h2>Un espacio para comprendernos</h2>
          <p className="body">
            Frecuencia Forgen nace de la intención de compartir herramientas, conocimientos,
            experiencias y perspectivas que nos permitan comprender un poco más quiénes somos, cómo
            vivimos y cómo nos relacionamos con nuestra propia existencia.
          </p>
          <p className="body">
            Integramos diferentes enfoques del desarrollo personal, la espiritualidad, la filosofía
            y conocimientos provenientes de distintas disciplinas científicas, reconociendo sus
            diferencias, alcances y limitaciones.
          </p>
          <p className="body">
            No pretendemos establecer verdades absolutas, diagnosticar personas ni determinar cómo
            deberían vivir sus vidas. Nuestra intención es abrir nuevas preguntas, ampliar
            perspectivas y facilitar procesos de autoconocimiento.
          </p>
          <p className="body">
            Creemos que comprender lo que nos sucede puede ayudarnos a descubrir nuevas maneras de
            relacionarnos con nuestras experiencias, nuestras emociones y nuestras decisiones.
          </p>
          <p className="body">
            No buscamos que dependas de nuestras respuestas, sino que desarrolles tus propios
            recursos para encontrarlas.
          </p>
          <p className="body">Nosotros también estamos aprendiendo el arte de vivir.</p>
        </section>

        <section className="textpage-block" id="alcance">
          <h2>Alcance de nuestras herramientas y servicios</h2>
          <p className="body">
            Los contenidos, consultorías, meditaciones, experiencias, formaciones, libros,
            evaluaciones y demás recursos ofrecidos por Frecuencia Forgen tienen una finalidad
            educativa, reflexiva y de desarrollo personal.
          </p>
          <p className="body">
            No constituyen diagnósticos médicos, psicológicos o psiquiátricos, ni reemplazan
            tratamientos, indicaciones o acompañamientos de profesionales de la salud debidamente
            habilitados.
          </p>
          <p className="body">
            Las prácticas espirituales y las interpretaciones simbólicas se ofrecen como
            posibilidades de exploración personal, no como afirmaciones clínicas ni explicaciones
            comprobadas sobre el origen de una enfermedad.
          </p>
          <p className="body">
            Cada persona atraviesa sus propios procesos, por lo que las experiencias y los
            resultados pueden variar.
          </p>
          <p className="body">
            Invitamos a utilizar nuestras herramientas con libertad, discernimiento y respeto por
            las propias necesidades, buscando acompañamiento profesional cuando resulte necesario.
          </p>
        </section>

        <section className="textpage-block" id="privacidad">
          <h2>Privacidad y cuidado de la información</h2>
          <p className="body">
            Entendemos que el autoconocimiento puede involucrar experiencias, emociones e
            información profundamente personales.
          </p>
          <p className="body">
            Por eso, consideramos fundamental respetar la privacidad, la intimidad y los límites de
            cada persona que forma parte de Frecuencia Forgen.
          </p>
          <p className="body">
            Buscamos recopilar únicamente la información necesaria para brindar nuestros servicios y
            recursos, evitando solicitar datos personales que no resulten pertinentes.
          </p>
          <p className="body">
            Compartir una experiencia personal siempre debe ser una elección, nunca una obligación.
          </p>
          <p className="body">
            Nuestro compromiso es promover un espacio de respeto, cuidado y confianza.
          </p>
        </section>

        <section className="textpage-block" id="etica">
          <h2>Nuestro compromiso ético</h2>
          <p className="body">
            No creemos que exista una única manera de vivir, sanar, comprendernos o evolucionar.
          </p>
          <p className="body">
            Creemos en la posibilidad de aprender, cuestionar, experimentar y elegir.
          </p>
          <p className="body">
            Compartimos lo que conocemos, reconocemos lo que desconocemos y permanecemos abiertos a
            seguir aprendiendo.
          </p>
          <p className="body">
            Respetamos la autonomía de cada persona y entendemos que acompañar no significa dirigir
            la vida de otro, sino ofrecer recursos para que pueda construir la suya.
          </p>
          <p className="body">
            No compartimos porque hayamos terminado de aprender. Compartimos porque, mientras
            aprendemos a vivir, descubrimos cosas que también pueden ayudar a otros a hacerlo.
          </p>
        </section>

        <p className="textpage-sign">Frecuencia Forgen — El arte de vivir.</p>
      </article>
    </TextPage>
  );
}
