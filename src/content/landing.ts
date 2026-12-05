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
    href: "#contacto",
    tone: "a",
  },
  {
    title: "Coaching grupal y talleres",
    text: "Aprender, compartir y experimentar en comunidad.",
    cta: "Explorar talleres",
    href: "#contacto",
    tone: "b",
  },
  {
    title: "Meditaciones",
    text: "Espacios para cultivar presencia y conexión interior.",
    cta: "Explorar prácticas",
    href: "#contacto",
    tone: "c",
  },
  {
    title: "Membresía mensual",
    text: "Programas, formación y acompañamiento continuo para tu desarrollo.",
    cta: "Ver programas",
    href: "#contacto",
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

/** 08 — Testimonios (placeholders hasta tener relatos reales) */
export const TESTIMONIALS = [1, 2, 3].map((n) => ({
  quote: "Espacio reservado para el relato auténtico de un consultante.",
  initials: `T${n}`,
  name: `Testimonio ${n}`,
  detail: "Proceso realizado",
}));
