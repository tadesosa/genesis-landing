import { ImageResponse } from "next/og";
import { STAR_PATHS, STAR_VIEWBOX } from "@/components/icons/paths";
import { SITE } from "@/content/site";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen para compartir en redes (Open Graph). */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "radial-gradient(120% 90% at 80% 0%, #15315A 0%, #0D141C 58%)",
        color: "#EFF4F9",
      }}
    >
      <svg width="64" height="62" viewBox={STAR_VIEWBOX} fill="#8DC6D3">
        {STAR_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      <div style={{ marginTop: 40, fontSize: 28, letterSpacing: 8, color: "#8DC6D3" }}>
        FRECUENCIA FORGEN · GÉNESIS LAB
      </div>
      <div style={{ marginTop: 24, fontSize: 76, lineHeight: 1.05, maxWidth: 900 }}>
        El arte de crearnos comienza cuando aprendemos a observarnos.
      </div>
    </div>,
    size,
  );
}
