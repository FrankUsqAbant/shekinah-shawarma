import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { EXTRAS, NEGOCIO, PROTEINAS, SALSAS, soles } from '../data/negocio';
import { usePedido } from '../lib/pedido';
import { prefersReducedMotion } from '../lib/motion';
import { BotonLink, Eyebrow, IcoCheck, externo } from './ui';

/** Monto que «salta» suave al cambiar (sin animación con prefers-reduced-motion). */
export function Monto({ valor, className = '' }: { valor: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(valor);
  useEffect(() => {
    if (prev.current === valor || !ref.current || prefersReducedMotion()) {
      prev.current = valor;
      return;
    }
    prev.current = valor;
    gsap.fromTo(ref.current, { yPercent: 35, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: 'power3.out' });
  }, [valor]);
  return (
    <span className={`monto ${className}`}>
      <span ref={ref} className="monto__v">
        {valor}
      </span>
    </span>
  );
}

function Opcion({
  tipo,
  name,
  etiqueta,
  precio,
  checked,
  onChange,
  mitad,
}: {
  tipo: 'radio' | 'checkbox';
  name: string;
  etiqueta: string;
  precio?: string;
  checked: boolean;
  onChange: () => void;
  mitad?: boolean;
}) {
  return (
    <label className={`op ${mitad ? 'op--mitad' : ''}`} data-on={checked}>
      <input className="op__input" type={tipo} name={name} checked={checked} onChange={onChange} />
      <span className={`op__ind op__ind--${tipo}`} aria-hidden="true">
        {tipo === 'checkbox' ? <IcoCheck /> : <span className="op__punto" />}
      </span>
      <span className="op__lbl t-cuerpo-mm">{etiqueta}</span>
      {precio && <span className="op__precio t-cuerpo-s">{precio}</span>}
    </label>
  );
}

function Paso({ n, titulo, pista, children, mitades }: { n: string; titulo: string; pista: React.ReactNode; children: React.ReactNode; mitades?: boolean }) {
  return (
    <fieldset className="paso" data-reveal>
      <legend className="paso__tit">
        <span className="t-ital-m brand paso__n">{n}</span>
        <span className="paso__titulo">{titulo}</span>
        <span className="t-etq-s muted">{pista}</span>
      </legend>
      <div className={`paso__ops ${mitades ? 'paso__ops--mitades' : ''}`}>{children}</div>
    </fieldset>
  );
}

export function Ticket() {
  const pd = usePedido();
  return (
    <aside className="ticket" data-surface="oscuro" aria-label="Resumen de tu shawarma">
      <div className="ticket__cab">
        <p className="t-etq-m acc">Tu shawarma</p>
        <p className="ticket__prot">
          <Monto valor={pd.p.nombre} />
        </p>
      </div>
      <hr className="divisor" />
      <ul className="ticket__lineas t-cuerpo-m">
        <li>
          <span className="muted">Shawarma {pd.p.frase}</span>
          <span>{soles(pd.p.precio)}</span>
        </li>
        {pd.extrasSel.map((e) => (
          <li key={e.id} className="ticket__extra">
            <span className="muted">{e.nombre}</span>
            <span className={e.precio === null ? 'acc t-etq-s' : ''}>{e.precio === null ? 'Consultar' : `+ ${soles(e.precio)}`}</span>
          </li>
        ))}
        <li>
          <span className="muted">Salsas</span>
          <span className="ticket__salsas">{pd.salsasEtiqueta}</span>
        </li>
      </ul>
      <hr className="divisor" />
      <div className="ticket__total" aria-live="polite" aria-atomic="true">
        <span className="t-etq-m muted">Total referencial</span>
        <Monto valor={pd.total} className="ticket__monto" />
      </div>
      {pd.porConfirmar.length > 0 && <p className="t-cuerpo-s acc ticket__extra-nota">+ extras por confirmar con el local</p>}
      <BotonLink wa ancho href={pd.url} {...externo} className="ticket__cta">
        Pedir por WhatsApp
      </BotonLink>
      <div className="ticket__msg">
        <p className="t-etq-s muted">Mensaje que se envía</p>
        <p className="t-cuerpo-s">{pd.mensaje}</p>
      </div>
      <p className="t-cuerpo-s muted">Se abre WhatsApp al {NEGOCIO.telefono} con tu pedido escrito. El local confirma el precio final.</p>
    </aside>
  );
}

export function Armador() {
  const pd = usePedido();
  return (
    <section id="armador" className="sec armador" data-surface="claro" aria-labelledby="armador-titulo">
      <div className="wrap">
        <header className="sec__head">
          <div className="sec__titulos">
            <Eyebrow num="03">Arma tu shawarma</Eyebrow>
            <h2 id="armador-titulo" className="t-display-l" data-reveal>
              Elige, suma y pide.
            </h2>
          </div>
          <div className="sec__aviso" data-reveal>
            <p className="t-cuerpo-m muted">
              Elige la proteína, las salsas y los extras de la pizarra. El total se actualiza al instante y el pedido llega escrito a WhatsApp.
            </p>
          </div>
        </header>
        <div className="armador__cuerpo">
          <form className="armador__pasos" onSubmit={(e) => e.preventDefault()} aria-label="Armador de shawarma">
            <Paso n="1" titulo="Proteína" pista="Elige una">
              {PROTEINAS.map((p) => (
                <Opcion key={p.id} tipo="radio" name="proteina" etiqueta={p.nombre} precio={soles(p.precio)} checked={pd.proteina === p.id} onChange={() => pd.setProteina(p.id)} />
              ))}
            </Paso>
            <Paso n="2" titulo="Salsas" pista={<><span className="pista-esc">Las que quieras</span><span className="pista-mov">La de ajo ya viene</span></>} mitades>
              {SALSAS.map((s) => (
                <Opcion key={s.id} tipo="checkbox" name="salsas" etiqueta={s.nombre} precio={s.nota} checked={pd.salsas.includes(s.id)} onChange={() => pd.toggleSalsa(s.id)} mitad />
              ))}
            </Paso>
            <Paso n="3" titulo="Extras" pista="Según pizarra">
              {EXTRAS.map((e) => (
                <Opcion
                  key={e.id}
                  tipo="checkbox"
                  name="extras"
                  etiqueta={e.nombre}
                  precio={e.precio === null ? 'Consultar' : `+ ${soles(e.precio)}`}
                  checked={pd.extras.includes(e.id)}
                  onChange={() => pd.toggleExtra(e.id)}
                />
              ))}
            </Paso>
          </form>
          <div className="armador__ticket" data-reveal>
            <Ticket />
          </div>
        </div>
      </div>
    </section>
  );
}
