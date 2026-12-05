"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

export type RadarDimension = {
  label: string;
  /** Valor entre 0 y 1. */
  value: number;
};

type RadarProps = {
  dimensions: RadarDimension[];
  /** Texto accesible que resume el gráfico. */
  label: string;
  /** Anima el área desde el centro. Se ignora si la persona pidió reducir el movimiento. */
  animate?: boolean;
  /** "view": dibuja al entrar en pantalla (como en la landing). "mount": apenas se monta. */
  trigger?: "view" | "mount";
  /** Por debajo de este valor la etiqueta se resalta como "a trabajar". */
  lowThreshold?: number;
  durationMs?: number;
  className?: string;
};

const R = 140;
const LABEL_OFFSET = 26;
const RINGS = [1, 2, 3, 4];
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * Radar SVG de N dimensiones (en la landing, 10).
 * Pensado para reutilizarse con el resultado real del test.
 */
export function Radar({
  dimensions,
  label,
  animate = true,
  trigger = "view",
  lowThreshold = 0.5,
  durationMs = 1600,
  className = "radar",
}: RadarProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  // Progreso de la animación (0 = todo en el centro, 1 = valores finales).
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    let frame = 0;

    const draw = () => {
      if (!animate || prefersReducedMotion()) {
        setProgress(1);
        return;
      }
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / durationMs, 1);
        setProgress(easeOutQuart(t));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    if (trigger === "mount" || !("IntersectionObserver" in window)) {
      draw();
      return () => cancelAnimationFrame(frame);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          draw();
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(svg);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [animate, trigger, durationMs]);

  const n = dimensions.length;
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (i: number, r: number): [number, number] => [
    Math.cos(angle(i)) * r,
    Math.sin(angle(i)) * r,
  ];
  const toPoints = (pts: [number, number][]) => pts.map((p) => p.join(",")).join(" ");

  const valuePoints = dimensions.map((d, i) => point(i, R * clamp01(d.value) * progress));
  const description = dimensions
    .map((d) => `${d.label}: ${Math.round(clamp01(d.value) * 100)}%`)
    .join(", ");

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="-270 -200 540 400"
      role="img"
      aria-label={`${label}. ${description}.`}
    >
      {RINGS.map((ring) => (
        <polygon
          key={ring}
          className="grid"
          points={toPoints(dimensions.map((_, i) => point(i, (R * ring) / RINGS.length)))}
        />
      ))}
      {dimensions.map((d, i) => {
        const [x, y] = point(i, R);
        return <line key={d.label} className="axis" x1={0} y1={0} x2={x} y2={y} />;
      })}
      {dimensions.map((d, i) => {
        const [x, y] = point(i, R + LABEL_OFFSET);
        const anchor = Math.abs(x) < 8 ? "middle" : x > 0 ? "start" : "end";
        return (
          <text
            key={d.label}
            className={d.value < lowThreshold ? "lbl low" : "lbl"}
            x={x}
            y={y + 4}
            textAnchor={anchor}
          >
            {d.label}
          </text>
        );
      })}
      <polygon className="area" points={toPoints(valuePoints)} />
      {valuePoints.map(([x, y], i) => (
        <circle key={dimensions[i].label} className="pt" r={4} cx={x} cy={y} />
      ))}
    </svg>
  );
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}
