/** Datos generales del sitio y navegación. */

export const SITE = {
  name: "Frecuencia Forgen",
  lab: "Génesis Lab",
  title: "Frecuencia Forgen · Génesis Lab",
  description:
    "Génesis Lab, Laboratorio de Evolución Humana. Explorá cómo pensás, sentís y decidís. Descubrí tu mapa personal.",
  instagram: "https://instagram.com/frecuenciaforgen",
  instagramHandle: "@frecuenciaforgen",
  testHref: "/test",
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
      { href: "#laboratorio", label: "El laboratorio" },
      { href: "#mapa", label: "Autoconocimiento" },
      { href: "#caminos", label: "Servicios" },
      { href: "#biblioteca", label: "Biblioteca" },
    ],
  },
  {
    title: "Conectá",
    links: [
      { href: SITE.instagram, label: "Instagram", external: true },
      { href: "#podcast", label: "Podcast" },
      { href: "#contacto", label: "Contacto" },
      { href: "#contacto", label: "Preguntas frecuentes" },
    ],
  },
];
