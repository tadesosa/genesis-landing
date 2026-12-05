import { Cormorant, Montserrat } from "next/font/google";
// import localFont from "next/font/local";

/** Display provisoria hasta tener la licencia web de Kugile. */
export const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

/*
 * Kugile (tipografía display oficial del manual).
 * Cuando tengamos la licencia web:
 *   1. Copiar los archivos .woff2 a src/app/fonts/ (por ejemplo Kugile-Regular.woff2).
 *   2. Descomentar este bloque y el import de localFont de arriba.
 *   3. Sumar `kugile.variable` a la lista `fontVariables` de abajo.
 * El token --font-display (src/styles/tokens.css) ya usa --font-kugile si existe
 * y si no cae a Cormorant, así que no hay que tocar CSS.
 *
 * export const kugile = localFont({
 *   src: [{ path: "./fonts/Kugile-Regular.woff2", weight: "400", style: "normal" }],
 *   variable: "--font-kugile",
 *   display: "swap",
 * });
 */

export const fontVariables = [cormorant.variable, montserrat.variable].join(" ");
