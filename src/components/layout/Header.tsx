"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { MonoIcon } from "@/components/icons";
import { NAV_LINKS, SITE } from "@/content/site";

/** Menú fijo: se vuelve sólido al hacer scroll y en celular abre un menú a pantalla completa. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header className={scrolled ? "nav scrolled" : "nav"}>
        <a href="#inicio" className="nav-brand" aria-label="Frecuencia Forgen, inicio">
          <MonoIcon className="nav-mono" />
          <span className="nav-word">
            <small>Frecuencia</small>Forgen
          </span>
        </a>
        <nav className="nav-links" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <Link href={SITE.testHref} className="btn btn-sm btn-light nav-cta">
          Hacer el test
        </Link>
        <button
          type="button"
          className="nav-burger"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="drawer"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </header>

      <div
        className={open ? "drawer open" : "drawer"}
        id="drawer"
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Menú móvil">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              <em>{link.number}</em>
              {link.label}
            </a>
          ))}
        </nav>
        <Link href={SITE.testHref} className="btn btn-light" onClick={close}>
          Comenzá tu experiencia
        </Link>
      </div>
    </>
  );
}
