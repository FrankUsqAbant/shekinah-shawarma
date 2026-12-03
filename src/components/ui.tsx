import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export const IcoWhatsApp = ({ className = '' }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2.2a9.7 9.7 0 0 0-8.3 14.8L2.4 21.6l4.7-1.2A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.7.8-2.7-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z"
    />
  </svg>
);
export const IcoFlecha = ({ className = '' }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
  </svg>
);
export const IcoPin = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 18s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10Z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="10" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
export const IcoCheck = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7.2 5.6 10l5.9-6" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

/** Antetítulo: «01 —— LA CARTA» (Etiqueta/M, color accent). */
export function Eyebrow({ num, children, className = '' }: { num?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow t-etq-m ${className}`} data-reveal>
      {num && <span>{num}</span>}
      <span className="eyebrow__filete" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

type Tipo = 'primario' | 'secundario' | 'texto';
type Comunes = { tipo?: Tipo; wa?: boolean; flecha?: boolean; children: ReactNode; className?: string; ancho?: boolean };

export function BotonLink({ tipo = 'primario', wa, flecha, children, className = '', ancho, ...rest }: Comunes & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`btn btn--${tipo} ${ancho ? 'btn--ancho' : ''} ${className}`} {...rest}>
      {wa && <IcoWhatsApp />}
      <span className="t-boton">{children}</span>
      {flecha && <IcoFlecha />}
    </a>
  );
}

export function Boton({ tipo = 'primario', wa, flecha, children, className = '', ancho, ...rest }: Comunes & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={`btn btn--${tipo} ${ancho ? 'btn--ancho' : ''} ${className}`} {...rest}>
      {wa && <IcoWhatsApp />}
      <span className="t-boton">{children}</span>
      {flecha && <IcoFlecha />}
    </button>
  );
}

export const externo = { target: '_blank', rel: 'noopener noreferrer' } as const;
