/** Datos generales del sitio y navegación. */

export const SITE = {
  name: "Frecuencia Forgen",
  lab: "Génesis Lab",
  title: "Frecuencia Forgen · Génesis Lab",
  description:
    "Génesis Lab, Laboratorio de Evolución Humana. Explorá cómo pensás, sentís y decidís. Descubrí tu mapa personal.",
  instagram: "https://instagram.com/frecuenciaforgen",
  instagramHandle: "@frecuenciaforgen",
  podcast: "https://open.spotify.com/show/033I9WFxPM0xs1mvs6ilqO",
  /** WhatsApp de Facundo, formato internacional sin "+" (para wa.me). */
  whatsapp: "5493364270516",
  whatsappDisplay: "+54 9 336 427 0516",
  // TODO: mostrarlo en la página cuando Facundo cree la cuenta.
  email: "frecuenciaforgen@gmail.com",
  testHref: "/test",
} as const;

/** Link a WhatsApp con un mensaje ya escrito. */
export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Libro: "El Arte de Observarnos" (colección El Arte de Vivir). */
export const BOOK = {
  title: "El Arte de Observarnos",
  collection: "El Arte de Vivir",
  cover: "/media/portada-el-arte-de-observarnos.png",
  sample: "/media/el-arte-de-observarnos-muestra.pdf",
  buy: whatsappLink(
    "¡Hola, Facu! Leí la primera experiencia de El Arte de Observarnos y me gustaría acceder al e-book completo. ¿Me compartís cómo adquirirlo?",
  ),
} as const;

export type NavLink = { href: string; label: string; number: string };

/** Menú principal (escritorio) y menú móvil. `number` es el número de sección que muestra el menú móvil. */
export const NAV_LINKS: NavLink[] = [
  { href: "#laboratorio", label: "Laboratorio", number: "02" },
  { href: "#mapa", label: "Tu mapa", number: "03" },
  { href: "#caminos", label: "Servicios", number: "04" },
  { href: "#metodo", label: "Método", number: "05" },
  { href: "#biblioteca", label: "Biblioteca", number: "06" },
  { href: "#contacto", label: "Contacto", number: "10" },
];

export type FooterColumn = {
  title: string;
  links: { href: string; label: string; external?: boolean }[];
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Explorá",
    links: [
      { href: "/#laboratorio", label: "El laboratorio" },
      { href: "/#mapa", label: "Autoconocimiento" },
      { href: "/#caminos", label: "Servicios" },
      { href: "/#biblioteca", label: "Biblioteca" },
    ],
  },
  {
    title: "Conectá",
    links: [
      { href: SITE.instagram, label: "Instagram", external: true },
      { href: SITE.podcast, label: "Podcast", external: true },
      {
        href: whatsappLink("¡Hola, Facu! Vengo de la página de Frecuencia Forgen."),
        label: "WhatsApp",
        external: true,
      },
      { href: "/historia", label: "Mi historia" },
    ],
  },
];
