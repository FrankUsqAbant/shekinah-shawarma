import { useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';
import { Eyebrow } from './ui';

const FOTOS = [
  { src: 'img/vegetariano.webp', w: 640, h: 680, plato: 'Shawarma vegetariano', alt: 'Shawarma vegetariano en el papel de la marca, con vegetales salteados y salsa blanca, sobre un plato de terracota.' },
  { src: 'img/kaftas.webp', w: 610, h: 700, plato: 'Kaftas', alt: 'Tres kaftas en brochetas de madera dorándose en una sartén negra.' },
  { src: 'img/bebida.webp', w: 610, h: 1000, plato: 'De la barra', alt: 'Bebida ámbar servida en una taza de vidrio con una rodaja de limón.' },
];

export function Galeria() {
  const track = useRef<HTMLDivElement>(null);
  const [activa, setActiva] = useState(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const paso = card.offsetWidth + 16;
      setActiva(Math.min(FOTOS.length - 1, Math.round(el.scrollLeft / paso)));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="cocina" className="sec galeria" data-surface="oscuro" aria-labelledby="galeria-titulo">
      <div className="wrap">
        <header className="sec__head">
          <div className="sec__titulos">
            <Eyebrow num="04">De la cocina</Eyebrow>
            <h2 id="galeria-titulo" className="t-display-l" data-reveal>
              Hecho en la casona.
            </h2>
          </div>
          <div className="sec__aviso" data-reveal>
            <p className="t-cuerpo-m muted">
              Fotos publicadas por el propio negocio.<span className="galeria__frase"> Del trompo a la plancha, en el papel de la marca.</span>
              <span className="galeria__desliza"> Desliza para ver más.</span>
            </p>
          </div>
        </header>
      </div>
      <div className="galeria__track" ref={track} tabIndex={0} aria-label="Fotos de platos (desliza)">
        {FOTOS.map((f) => (
          <figure className="foto" key={f.src}>
            <div className="foto__marco" data-reveal-foto>
              <img src={asset(f.src)} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
            </div>
            <figcaption className="foto__pie">
              <span className="t-ital-m foto__plato">{f.plato}</span>
              <span className="t-etq-s muted">Foto del negocio</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="wrap">
        <div className="galeria__ind" aria-hidden="true">
          {FOTOS.map((_, i) => (
            <span key={i} data-on={i === activa} />
          ))}
        </div>
      </div>
    </section>
  );
}
