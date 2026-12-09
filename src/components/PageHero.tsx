import type { ReactNode } from "react";

/**
 * Cabecera de página interior: etiqueta, titular grande y entradilla. Entra con la misma subida que el hero.
 * Con `h1`, la etiqueta pasa a ser la H1 con la búsqueda principal y el titular grande queda como eslogan visual.
 */
export function PageHero({ label, h1, title, lead, children }: { label?: string; h1?: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  const rise = (ms: number) => ({ animationDelay: `${ms}ms` });
  const Label = h1 ? "h1" : "p";
  const Title = h1 ? "p" : "h1";
  return (
    <header className="wrap pt-40 pb-20 md:pt-48 md:pb-28">
      <Label className={`label animate-rise ${h1 ? "font-sans [word-spacing:normal]" : ""}`} style={rise(60)}>
        {h1 ?? label}
      </Label>
      <Title className="mt-6 max-w-[14ch] text-display animate-rise-y" style={rise(0)}>
        {title}
      </Title>
      {lead && (
        <p className="mt-8 max-w-[38rem] text-lead text-text-2 animate-rise-y" style={rise(60)}>
          {lead}
        </p>
      )}
      {children}
    </header>
  );
}
