import Link from "next/link";
import { StarIcon } from "@/components/icons";
import { Arrow } from "@/components/ui/Arrow";
import { SITE } from "@/content/site";

/** Cierre: llamado final al test. */
export function Closing() {
  return (
    <section className="closing" id="cierre">
      <div className="closing-pattern" aria-hidden="true" />
      <div className="wrap narrow center">
        <StarIcon className="closing-star reveal" />
        <h2 className="title reveal">
          Toda evolución comienza con <em>una elección.</em>
        </h2>
        <p className="lead reveal">¿Qué elegís crear a partir de hoy?</p>
        <Link href={SITE.testHref} className="btn btn-light reveal">
          Comenzar mi experiencia <Arrow />
        </Link>
      </div>
    </section>
  );
}
