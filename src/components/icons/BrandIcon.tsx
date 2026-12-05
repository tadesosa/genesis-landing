import type { SVGProps } from "react";

type BrandIconProps = Omit<SVGProps<SVGSVGElement>, "viewBox" | "children"> & {
  viewBox: string;
  paths: readonly string[];
  /** Texto accesible. Sin label el ícono es decorativo (aria-hidden). */
  label?: string;
};

/** SVG base para los íconos de marca: hereda el color del texto (currentColor). */
export function BrandIcon({ viewBox, paths, label, ...props }: BrandIconProps) {
  const a11y = label
    ? { role: "img", "aria-label": label }
    : { "aria-hidden": true as const, focusable: "false" as const };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={viewBox} {...a11y} {...props}>
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
