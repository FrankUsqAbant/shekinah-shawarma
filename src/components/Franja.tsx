import { NEGOCIO } from '../data/negocio';
import { externo } from './ui';

/** Franja obligatoria de demo (componente «Banner demo» 4:155). Sticky arriba, 36 px escritorio / 40 px móvil. */
export function Franja() {
  return (
    <div className="franja" data-surface="oscuro" role="note" aria-label="Aviso: sitio de demostración">
      <span className="franja__punto" aria-hidden="true" />
      <a className="t-etq-s franja__txt" href={NEGOCIO.demoUrl} {...externo}>
        Demo de diseño por abanto.dev · no es el sitio oficial
      </a>
    </div>
  );
}
