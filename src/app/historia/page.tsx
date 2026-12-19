import type { Metadata } from "next";
import Image from "next/image";
import { TextPage } from "@/components/layout/TextPage";
import { SITE, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Mi historia",
  description:
    "Quién es Facundo Gigli, creador de Frecuencia Forgen y Génesis Lab, y cómo nació este espacio.",
};

const PARAGRAPHS = [
  "En realidad, soy un ser humano como cualquier otro, que en algún momento de su vida decidió detenerse a observar cómo estaba viviendo. Había llegado a un punto en el que, por más que intentara encontrar respuestas afuera, algo dentro de mí seguía sin sentirse bien. Tenía conocimientos, capacidades, sueños y proyectos, pero también tenía miedos, inseguridades, contradicciones y una profunda sensación de no saber hacia dónde ir.",
  "Fue entonces cuando comencé a hacerme preguntas que nunca antes me había permitido hacer. A cuestionar mis creencias, a observar mis comportamientos, a reconocer mis emociones y a comprender que muchas de las decisiones que tomaba nacían de una manera de vivir que nunca había elegido conscientemente.",
  "Así comenzó mi camino de autoconocimiento. Un camino que me llevó a explorar distintas disciplinas, a conocer diferentes maneras de comprender la vida y, principalmente, a conocerme a mí mismo. Aprendí de libros, de maestros, de conversaciones, pero también de mis errores, de mis vínculos, de mis frustraciones y de todas aquellas veces en las que la vida no sucedió como esperaba.",
  "Con el tiempo, comencé a compartir esos aprendizajes con las personas que fueron apareciendo en mi vida. Descubrí que aquello que alguna vez me había generado sufrimiento podía convertirse en una herramienta para acompañar a alguien más. Que mis propias preguntas podían ayudar a otros a encontrar las suyas. Y que, quizás, una de las maneras más lindas de darle sentido a lo vivido era ponerlo al servicio de los demás.",
  "No porque hubiera encontrado todas las respuestas, sino porque había descubierto el valor de buscarlas.",
  "Hoy sigo aprendiendo. Sigo encontrándome con aspectos de mí que no comprendo, con hábitos que quiero transformar y con momentos en los que me cuesta llevar a la práctica aquello que tanto comparto. Sigo siendo ese ser humano que intenta vivir un poquito más consciente, más presente y más coherente con quien desea ser.",
  "De ese recorrido nace Frecuencia Forgen. No como un espacio creado por alguien que aprendió a vivir, sino como un espacio donde podamos aprender a hacerlo juntos. Donde podamos compartir herramientas, experiencias y preguntas que nos permitan comprendernos, elegirnos y construir una manera de vivir que tenga sentido para cada uno de nosotros.",
  "No pretendo enseñarte quién tenés que ser, ni decirte cómo deberías vivir tu vida. Mi intención es acompañarte a que lo descubras por vos mismo.",
  "Porque quizás nuestras historias sean diferentes, pero no lo sean tanto nuestras preguntas, nuestros miedos, nuestras ganas de sentirnos bien y ese deseo tan humano de encontrarle sentido a nuestra existencia.",
  "Y si algo de lo que comparto puede ayudarte a encontrarte un poquito más con vos, entonces todo este camino habrá adquirido un nuevo sentido.",
];

export default function HistoriaPage() {
  return (
    <TextPage>
      <article className="wrap narrow">
        <p className="tag">07 — Detrás del proyecto</p>
        <h1 className="title">
          ¿Quién es <em>Facundo?</em>
        </h1>
        <figure className="textpage-photo">
          <Image
            src="/media/facundo-retrato.jpg"
            alt="Retrato en blanco y negro de Facundo Gigli frente al mar"
            fill
            sizes="(max-width: 760px) 100vw, 760px"
            loading="eager"
          />
        </figure>
        <p className="lead italic">
          Ikigai Coach, Maestro de Registros Akáshicos, Biodescodificador, Coach en Neurociencia y
          Guía de Meditaciones. Muchos roles, muchos títulos, que quizás puedan explicar parte de lo
          que hago, pero que poco dicen acerca de quién soy.
        </p>
        {PARAGRAPHS.map((text) => (
          <p key={text.slice(0, 40)} className="body">
            {text}
          </p>
        ))}
        <p className="body">Gracias por estar acá.</p>
        <p className="textpage-sign">Facu.</p>
        <a
          href={whatsappLink("¡Hola, Facu! Leí tu historia en la página y quería escribirte.")}
          className="btn btn-light"
          target="_blank"
          rel="noopener noreferrer"
        >
          Escribime por WhatsApp
        </a>
        <p className="textpage-note">{SITE.whatsappDisplay}</p>
      </article>
    </TextPage>
  );
}
