# Frecuencia Forgen · Génesis Lab — Landing

Landing de **Génesis Lab, Laboratorio de Evolución Humana** (Frecuencia Forgen).
Hecha con **Next.js (App Router) + TypeScript**, publicada en **Vercel**.

---

## Cómo levantar el proyecto

Necesitás **Node.js 20.9 o superior** (recomendado: 22, ver `.nvmrc`).

```bash
npm install      # instala las dependencias (solo la primera vez o cuando cambia package.json)
npm run dev      # levanta el sitio en http://localhost:3000 con recarga en vivo
```

Otros comandos:

| Comando             | Qué hace                                                      |
| ------------------- | ------------------------------------------------------------- |
| `npm run build`     | Compila la versión de producción (lo mismo que corre Vercel). |
| `npm start`         | Sirve la versión compilada (después de `build`).              |
| `npm run lint`      | ESLint: busca errores y malas prácticas.                      |
| `npm run typecheck` | Chequea los tipos de TypeScript.                              |
| `npm run format`    | Prettier: formatea todo el código.                            |
| `npm run check`     | Lint + tipos + formato. **Correlo antes de abrir un PR.**     |

> Tip: instalá las extensiones de ESLint y Prettier en tu editor y activá "formatear al guardar".

---

## Estructura de carpetas

```
public/
  brand/                 SVG de la marca (logo, monograma, estrella, patrones)
src/
  app/                   Rutas (App Router)
    layout.tsx           HTML base: idioma, fuentes, metadatos y Open Graph
    page.tsx             Home: arma la landing con las secciones en orden
    test/page.tsx        /test — "muy pronto" (acá va el test en la Fase 2)
    fonts.ts             Fuentes con next/font (y lugar preparado para Kugile)
    globals.css          Importa los estilos de src/styles en orden
    icon.svg             Favicon
    opengraph-image.tsx  Imagen para compartir en redes
  components/
    layout/              Header (menú) y Footer
    sections/            Una sección de la landing = un componente (Hero, StartingPoint, …)
    radar/Radar.tsx      Radar SVG reutilizable (recibe las dimensiones y valores)
    forms/               Formularios (newsletter)
    icons/               Íconos de marca (MonoIcon, LogoIcon, StarIcon)
    ui/                  Piezas chicas reutilizables (SectionTag, Arrow, RevealOnScroll)
  content/               Textos y datos en listas (menú, servicios, pasos, testimonios, radar)
  lib/                   Utilidades (por ejemplo, preferencia de movimiento reducido)
  styles/                CSS global ordenado: tokens → base → componentes → secciones → responsive → movimiento
```

### Convenciones

- **Colores, tipografías y espaciados**: siempre con las variables de `src/styles/tokens.css`
  (`var(--sky)`, `var(--navy)`, `var(--font-display)`, …). No escribir colores sueltos.
- **Estilos**: CSS global ordenado en `src/styles/`. Para un componente nuevo y aislado se puede
  usar un CSS Module (`MiComponente.module.css`). No usamos Tailwind.
- **Textos**: las listas de contenido viven en `src/content/`. Para cambiar un texto de una lista
  no hace falta tocar el componente.
- **Componentes**: server components por defecto. Solo llevan `"use client"` los que necesitan
  interacción (Header, Radar, NewsletterForm, RevealOnScroll).
- **Animación al hacer scroll**: agregar la clase `reveal` a un elemento alcanza.
  Todo respeta `prefers-reduced-motion`.
- **Fuentes**: Cormorant (provisoria) y Montserrat vía `next/font`. Kugile es la oficial:
  cuando esté la licencia web, seguir los pasos de `src/app/fonts.ts`.
- **Radar**: `<Radar dimensions={[{ label: "Presencia", value: 0.78 }, …]} label="…" />`.
  Los valores van de 0 a 1. El mismo componente va a dibujar el resultado real del test.

---

## Cómo trabajamos en equipo

1. **Nadie trabaja directo en `main`.** `main` es lo que está publicado.
2. **Una rama por tarea**, creada desde `main` actualizado:
   ```bash
   git checkout main
   git pull
   git checkout -b feature/nombre-corto   # algo nuevo
   git checkout -b fix/nombre-corto       # un arreglo
   ```
3. **Commits claros y chicos**, en español, que digan qué cambia:
   `Agrega sección de preguntas frecuentes`, `Corrige el menú móvil en iPhone`.
4. Antes de subir: `npm run check` y `npm run build` sin errores.
5. **Subí la rama y abrí un Pull Request contra `main`**:
   ```bash
   git push -u origin feature/nombre-corto
   ```
   En el PR contá qué cambiaste y cómo probarlo (con captura si es visual).
6. **Vercel genera una preview automática por cada PR**: revisá ahí que se vea bien en
   escritorio y celular.
7. **Revisión**: la otra persona revisa el PR y lo aprueba. Recién ahí se hace merge a `main`,
   y Vercel publica el sitio.
8. **PRs chicos**: mejor varios PRs de una cosa cada uno que uno gigante. Se revisan más rápido
   y es más fácil volver atrás.

---

## Hoja de ruta

- **Fase 1** — Base profesional: Next.js + TypeScript en Vercel ✅ · Supabase (después)
- **Fase 2** — El test de autoconocimiento y el radar con el resultado real
- **Fase 3** — Pagos y agenda (Mercado Pago, Cal.com)
- **Fase 4** — Crecimiento
