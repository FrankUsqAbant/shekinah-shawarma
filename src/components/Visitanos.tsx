import { NEGOCIO, waLink } from '../data/negocio';
import { asset } from '../lib/asset';
import { BotonLink, Eyebrow, IcoFlecha, IcoPin, externo } from './ui';

export function Visitanos() {
  const datos: [string, string, boolean?][] = [
    ['Teléfono y WhatsApp', NEGOCIO.telefono],
    ['Horario', NEGOCIO.horario],
    ['Delivery', 'Consultar', true],
    ['Formas de pago', 'Consultar', true],
    ['Instagram y TikTok', '@shekinahshawarma'],
    ['Cómo reconocerla', 'Casona durazno, trompo en la puerta'],
  ];
  return (
    <section id="visitanos" className="sec visit" data-surface="claro" aria-labelledby="visit-titulo">
      <div className="wrap visit__in">
        <div className="visit__datos">
          <Eyebrow num="05">Visítanos</Eyebrow>
          <div className="visit__dir" data-reveal>
            <h2 id="visit-titulo" className="t-display-l visit__calle">
              {NEGOCIO.direccion}
            </h2>
            <p className="t-ital-l muted visit__barrio">{NEGOCIO.barrio}</p>
          </div>
          <dl className="visit__grilla" data-reveal>
            {datos.map(([l, v, acc]) => (
              <div key={l} className="visit__dato">
                <dt className="t-etq-s muted">{l}</dt>
                <dd className={`t-plato ${acc ? 'acc' : ''}`}>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="visit__acciones" data-reveal>
            <BotonLink wa href={waLink('Hola Shekináh, quiero hacer un pedido.')} {...externo}>
              Pedir por WhatsApp
            </BotonLink>
            <BotonLink tipo="secundario" flecha href={NEGOCIO.maps} {...externo}>
              Cómo llegar
            </BotonLink>
          </div>
        </div>
        <a className="placa" data-surface="oscuro" href={NEGOCIO.maps} {...externo} data-reveal aria-label="Abrir la ubicación en Google Maps">
          <span className="placa__arriba">
            <span className="t-etq-s muted">Cajamarca · Perú</span>
            <IcoPin />
          </span>
          <span className="placa__centro">
            <img src={asset('img/trompo.webp')} alt="" width={160} height={180} loading="lazy" className="placa__trompo" />
            <span className="t-plato placa__coords">{NEGOCIO.coords.texto}</span>
          </span>
          <span className="placa__abajo">
            <span className="t-nav">Abrir en Google Maps</span>
            <IcoFlecha className="acc placa__flecha" />
          </span>
        </a>
      </div>
    </section>
  );
}
