import { useEffect, useRef } from 'react';
import { NEGOCIO } from '../data/negocio';
import { usePedido } from '../lib/pedido';
import { Monto } from './Armador';
import { pausarScroll } from '../lib/motion';
import { Boton, BotonLink, externo } from './ui';

/** Barra de pedido fija en móvil (componente 7:40 · frame 14:264) con el total vivo. Abre la hoja A5. */
export function BarraMovil() {
  const pd = usePedido();
  return (
    <div className="barra" data-surface="oscuro">
      <div className="barra__total" aria-live="polite" aria-atomic="true">
        <span className="t-etq-s barra__rot">Tu shawarma</span>
        <Monto valor={pd.total} className="t-precio barra__monto" />
      </div>
      <Boton wa onClick={() => pd.setHojaAbierta(true)} aria-haspopup="dialog">
        Pedir por WhatsApp
      </Boton>
    </div>
  );
}

/** Hoja de confirmación → WhatsApp (A5 · 14:1097). */
export function HojaWhatsApp() {
  const pd = usePedido();
  const ref = useRef<HTMLDivElement>(null);
  const abierta = pd.hojaAbierta;
  useEffect(() => {
    document.documentElement.classList.toggle('hoja-abierta', abierta);
    pausarScroll(abierta);
    if (!abierta) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>('a,button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') pd.setHojaAbierta(false);
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('a,button');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abierta]);

  return (
    <div className="hoja" data-abierta={abierta} aria-hidden={!abierta}>
      <div className="hoja__velo" onClick={() => pd.setHojaAbierta(false)} />
      <div ref={ref} className="hoja__panel" data-surface="claro" role="dialog" aria-modal="true" aria-labelledby="hoja-rot" inert={!abierta}>
        <span className="hoja__asa" aria-hidden="true" />
        <p id="hoja-rot" className="t-etq-m acc">Tu pedido está listo</p>
        <p className="t-display-s hoja__total">{pd.totalTxt}</p>
        <div className="hoja__burbuja">
          <p className="t-etq-s muted">Mensaje para {NEGOCIO.telefono}</p>
          <p className="t-cuerpo-m">{pd.mensaje}</p>
        </div>
        <BotonLink wa ancho href={pd.url} {...externo}>
          Abrir WhatsApp
        </BotonLink>
        <Boton tipo="texto" onClick={() => pd.setHojaAbierta(false)}>
          Seguir editando
        </Boton>
        <p className="t-cuerpo-s muted">Precios referenciales de la pizarra. El local confirma el total.</p>
      </div>
    </div>
  );
}
