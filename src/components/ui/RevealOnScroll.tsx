"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Hace aparecer (una sola vez) los elementos con la clase `.reveal` al entrar en pantalla.
 * Los hermanos que aparecen juntos se escalonan con la variable CSS --d.
 * El estado inicial oculto solo aplica con la clase `.js` en <html> (ver layout),
 * así sin JavaScript el contenido se ve igual.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.visible)"));

    const groups = new Map<Element | null, number>();
    reveals.forEach((el) => {
      const i = groups.get(el.parentElement) ?? 0;
      el.style.setProperty("--d", `${Math.min(i * 0.08, 0.4)}s`);
      groups.set(el.parentElement, i + 1);
    });

    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      reveals.forEach((el) => el.classList.add("visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    reveals.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
