import { asset } from '../lib/asset';
import { Eyebrow } from './ui';

const RING = 'SHEKINÁH · SHAWARMA · CAJAMARCA · SABORES QUE CONECTAN · ';

/** Anillo de texto (componente «Anillo trompo» 7:50): SVG con textPath, radio 228 sobre 520. */
export function Anillo() {
  return (
    <svg className="anillo" viewBox="0 0 520 520" aria-hidden="true" data-anillo>
      <defs>
        <path id="anillo-ruta" d="M260 260 m0 -228 a228 228 0 1 1 0 456 a228 228 0 1 1 0 -456" />
      </defs>
      <text className="anillo__txt">
        <textPath href="#anillo-ruta" textLength={2 * Math.PI * 228 - 4} lengthAdjust="spacing">
          {RING}
        </textPath>
      </text>
    </svg>
  );
}

export function Trompo() {
  return (
    <section id="trompo" className="sec trompo" data-surface="oscuro" aria-labelledby="trompo-titulo">
      <div className="wrap trompo__in">
        <div className="trompo__txt">
          <Eyebrow num="02">El trompo</Eyebrow>
          <h2 id="trompo-titulo" className="t-display-l" data-reveal>
            Sabores que conectan.
          </h2>
          <p className="t-cuerpo-l muted" data-reveal>
            El trompo es nuestro sello: está en el logo, en el papel de cada shawarma y en el disco blanco sobre la puerta de la casona.
          </p>
          <dl className="trompo__cifras" data-reveal>
            {[
              ['04', 'Shawarmas'],
              ['05', 'Salsas'],
              ['05', 'Extras'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="t-etq-s muted">{l}</dt>
                <dd className="t-numeral acc" data-contar={n}>
                  {n}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="trompo__fig" data-trompo-escena>
          <span className="trompo__halo" aria-hidden="true" />
          <Anillo />
          <span className="trompo__orbita" aria-hidden="true" />
          <div className="trompo__eje" data-trompo>
            <img src={asset('img/trompo.webp')} alt="Isotipo de Shekináh: un trompo de shawarma con su llama roja." width={640} height={720} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
