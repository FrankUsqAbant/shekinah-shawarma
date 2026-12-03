import { CARTA, type Fila } from '../data/negocio';
import { Eyebrow } from './ui';

function FilaCarta({ f }: { f: Fila }) {
  return (
    <li className="fila" data-fila>
      <span className="fila__linea">
        <span className="fila__nombre t-plato">{f.nombre}</span>
        <span className="fila__guia" aria-hidden="true" />
        {f.precio ? (
          <span className="fila__precio t-precio">{f.precio}</span>
        ) : (
          <span className="fila__consultar t-etq-s" title="Precio no visible o por confirmar">
            Consultar
          </span>
        )}
      </span>
      {f.detalle && <span className="fila__detalle t-cuerpo-s">{f.detalle}</span>}
    </li>
  );
}

export function Carta() {
  return (
    <section id="carta" className="sec carta" data-surface="claro" aria-labelledby="carta-titulo">
      <div className="wrap">
        <header className="sec__head">
          <div className="sec__titulos">
            <Eyebrow num="01">La carta</Eyebrow>
            <h2 id="carta-titulo" className="t-display-l" data-reveal>
              La pizarra de la casa
            </h2>
          </div>
          <div className="sec__aviso" data-reveal>
            <p className="t-cuerpo-m muted">Leída de las pizarras de la puerta. Precios referenciales en soles: el local confirma la vigencia al pedir.</p>
            <p className="t-etq-s acc">Consultar = precio no visible o por confirmar</p>
          </div>
        </header>

        <div className="carta__cols">
          {CARTA.map((col, ci) => (
            <div className="carta__col" key={ci}>
              {col.map((g) => (
                <div className="grupo" key={g.titulo}>
                  <div className="grupo__head">
                    <h3 className="t-ital-m brand">{g.titulo}</h3>
                    {g.nota && <p className="t-cuerpo-s muted">{g.nota}</p>}
                  </div>
                  {g.lista ? (
                    <p className="t-plato grupo__lista" data-fila>
                      {g.lista}
                    </p>
                  ) : (
                    <ul className="grupo__filas">
                      {g.filas!.map((f) => (
                        <FilaCarta key={f.nombre} f={f} />
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              {ci === 2 && (
                <figure className="cita" data-reveal>
                  <blockquote className="t-ital-m">«Encantada con la carne muy jugosa, la salsa de ajo y la limonada.»</blockquote>
                  {/* Ajuste de Abanto: cita anónima (sin nombre de pila). Texto textual de una reseña de Google, may-2026. */}
                  <figcaption className="t-etq-s muted">Reseña en Google · may-2026</figcaption>
                </figure>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
