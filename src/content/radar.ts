import type { RadarDimension } from "@/components/radar/Radar";

/**
 * Valores de muestra (0 a 1) para el radar de la sección 03.
 * Cuando exista el test, el resultado real se dibuja con el mismo componente <Radar />.
 */
export const SAMPLE_DIMENSIONS: RadarDimension[] = [
  { label: "Presencia", value: 0.78 },
  { label: "Autovalor", value: 0.52 },
  { label: "Seguridad", value: 0.84 },
  { label: "Dirección", value: 0.46 },
  { label: "Acción", value: 0.6 },
  { label: "Flexibilidad", value: 0.82 },
  { label: "Confianza", value: 0.4 },
  { label: "Vínculo", value: 0.68 },
  { label: "Propósito", value: 0.36 },
  { label: "Descanso", value: 0.8 },
];
