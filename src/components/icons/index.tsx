import type { SVGProps } from "react";
import { BrandIcon } from "./BrandIcon";
import {
  LOGO_PATHS,
  LOGO_VIEWBOX,
  MONO_PATHS,
  MONO_VIEWBOX,
  STAR_PATHS,
  STAR_VIEWBOX,
} from "./paths";

type IconProps = Omit<SVGProps<SVGSVGElement>, "viewBox" | "children"> & { label?: string };

/** Monograma "FF". */
export function MonoIcon(props: IconProps) {
  return <BrandIcon viewBox={MONO_VIEWBOX} paths={MONO_PATHS} {...props} />;
}

/** Logo completo: monograma + "Frecuencia Forgen". */
export function LogoIcon(props: IconProps) {
  return <BrandIcon viewBox={LOGO_VIEWBOX} paths={LOGO_PATHS} {...props} />;
}

/** Estrella de 4 puntas. */
export function StarIcon(props: IconProps) {
  return <BrandIcon viewBox={STAR_VIEWBOX} paths={STAR_PATHS} {...props} />;
}
