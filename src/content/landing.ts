import { whatsappLink } from "./site";

/**
 * Textos en forma de lista de la landing. Los títulos con énfasis (<em>)
 * viven en cada componente de sección porque llevan marcado.
 */

/** 01 — El punto de partida */
export const STARTING_POINTS = [
  "Tu mente no encuentra descanso.",
  "Repetís situaciones que querés cambiar.",
  "Te cuesta reconocer qué deseás realmente.",
  "Sentís que existe algo más allá de tu rutina.",
  "Querés conocerte, comprenderte y evolucionar.",
];

/** 02 — Pilares del laboratorio */
export const PILLARS = [
  { title: "Investigación", text: "Preguntas, estudio y observación." },
  { title: "Desarrollo", text: "Herramientas y mapas personales." },
  { title: "Experimentación", text: "Prácticas para vivirlo en el cuerpo." },
];

/** 03 — Pasos del test */
export const MAP_STEPS = [
  "Respondés con honestidad, a tu ritmo.",
  "Ves tu mapa: dónde estás en equilibrio y dónde no.",
  "Recibís prácticas concretas, gratis, para empezar hoy.",
];

/** 04 — Servicios. `tone` elige el degradé del placeholder (.ph-a … .ph-d). */
export const SERVICES = [
  {
    title: "Consultoría individual",
    text: "Un proceso personalizado de comprensión y evolución, 1 a 1.",
    cta: "Conocer más",
    href: whatsappLink("¡Hola, Facu! Quiero saber más sobre la consultoría individual."),
    tone: "a",
  },
  {
    title: "Coaching grupal y talleres",
    text: "Aprender, compartir y experimentar en comunidad.",
    cta: "Explorar talleres",
    href: whatsappLink("¡Hola, Facu! Quiero saber más sobre el coaching grupal y talleres."),
    tone: "b",
    image: "/media/espacio-talleres.jpg",
  },
  {
    title: "Meditaciones",
    text: "Espacios para cultivar presencia y conexión interior.",
    cta: "Explorar prácticas",
    href: whatsappLink("¡Hola, Facu! Quiero saber más sobre las meditaciones."),
    tone: "c",
  },
  {
    title: "Membresía mensual",
    text: "Programas, formación y acompañamiento continuo para tu desarrollo.",
    cta: "Ver programas",
    href: whatsappLink("¡Hola, Facu! Quiero saber más sobre la membresía mensual."),
    tone: "d",
  },
] as const;

/** 05 — Método */
export const METHOD_STEPS = [
  { title: "Me doy cuenta", text: "Observo." },
  { title: "Comprendo", text: "Reconozco cómo funciono." },
  { title: "Integro", text: "Le doy un lugar a mi historia." },
  { title: "Elijo", text: "Decido conscientemente." },
  { title: "Creo", text: "Experimento nuevas posibilidades." },
];

/** 08 — Testimonios: mensajes reales de consultantes (anónimos, enviados por Facundo). */
export const TESTIMONIALS = [
  {
    quote:
      "Gracias Facu de mi corazón, hoy me devolviste un poco de vida. Es muy importante para mí.",
    detail: "Consultoría individual",
  },
  {
    quote:
      "Hoy puedo decir que aprendí lo que es el amor propio, que todo lo podemos lograr y que no hay límites para nada. Día a día siento cómo todo empieza a alinearse.",
    detail: "Proceso de acompañamiento",
  },
  {
    quote:
      "Gracias de verdad por ser esa guía, por ser luz y mostrarme que se puede. Sin duda voy camino hacia mi mejor versión.",
    detail: "Proceso de acompañamiento",
  },
];
