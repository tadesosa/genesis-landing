import Link from "next/link";
import { LogoIcon } from "@/components/icons";
import { FOOTER_COLUMNS, SITE } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <LogoIcon className="footer-logo" label={SITE.name} />
            <p>Génesis · Laboratorio de Evolución Humana</p>
          </div>
          <div className="footer-cols">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="footer-heading">{col.title}</h2>
                {col.links.map((link) =>
                  link.external ? (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  ) : (
                    <a key={link.label} href={link.href}>
                      {link.label}
                    </a>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {SITE.name}</span>
          <span>
            <Link href="/legales#privacidad">Privacidad</Link> ·{" "}
            <Link href="/legales">Alcance y compromiso ético</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
