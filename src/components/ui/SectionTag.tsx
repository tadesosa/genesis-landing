/** Etiqueta editorial de sección: "01 — El punto de partida". */
export function SectionTag({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <p className="tag reveal">
      <b>{number}</b> — {children}
    </p>
  );
}
