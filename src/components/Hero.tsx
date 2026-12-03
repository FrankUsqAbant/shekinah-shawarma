import { waLink } from '../data/negocio';
import { asset } from '../lib/asset';
import { BotonLink, externo } from './ui';

const LETRAS = [...'SHEKINÁH'];

export function Hero() {
  return (
    <section id="inicio" className="hero" data-surface="oscuro" aria-labelledby="hero-titulo">
      <div className="hero__foto" data-hero-foto>
        {/*
          FOTO HERO — pendiente decisión de Frank antes de publicar.
          Origen: Wanderlog (agrega fotos de Google Maps), autor no firmado, 863×1080.
          Uso solo en la demo local hasta tener permiso del negocio o el archivo original.
        */}
        <picture>
          <source media="(max-width: 1099px)" srcSet={asset('img/hero-tres-m.webp')} />
          <img
            src={asset('img/hero-tres.webp')}
            alt="Tres shawarmas envueltos en el papel de la marca: de res, de pollo y de vegetales, sobre una tabla de madera."
            width={863}
            height={1080}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <span className="hero__velo" aria-hidden="true" />
        <p className="hero__pie t-etq-s">
          <span className="hero__pie-filete" aria-hidden="true" />
          Res, pollo y vegetales · vía Google Maps
        </p>
      </div>

      <div className="hero__txt">
        <div className="hero__bloque">
          <p className="eyebrow t-etq-m" data-hero-in>
            <span className="eyebrow__filete" aria-hidden="true" />
            <span>Comida árabe · Cajamarca</span>
          </p>
          <h1 id="hero-titulo" className="hero__marca">
            <span className="sr-only">Shekináh Shawarma</span>
            <span className="hero__wm t-display-xl" aria-hidden="true">
              {LETRAS.map((l, i) => (
                <span key={i} className="hero__letra-m">
                  <span className="hero__letra" data-letra>
                    {l}
                  </span>
                </span>
              ))}
            </span>
            <span className="hero__shawarma" aria-hidden="true">
              <span className="hero__filete" data-filete />
              <span className="t-marca">Shawarma</span>
              <span className="hero__filete" data-filete />
            </span>
          </h1>
          <p className="hero__lema t-ital-l" data-hero-in>
            El real shawarma de Cajamarca.
          </p>
          <p className="hero__bajada t-cuerpo-l" data-hero-in>
            Shawarmas de pollo, res, mixto y vegetariano, kaftas, falafel y hummus a la cajamarquina, en una casona de Barrio San Sebastián.
          </p>
          <div className="hero__acciones" data-hero-in>
            <BotonLink wa href={waLink('Hola Shekináh, quiero hacer un pedido.')} {...externo} className="hero__wa">
              Pedir por WhatsApp
            </BotonLink>
            <BotonLink tipo="secundario" flecha href="#carta">
              Ver la carta
            </BotonLink>
          </div>
        </div>
        <dl className="hero__datos" data-hero-in>
          <div>
            <dt className="t-etq-s">72 reseñas · Google Maps</dt>
            <dd className="hero__cifra">4,7 ★</dd>
          </div>
          <span className="hero__sep" aria-hidden="true" />
          <div>
            <dt className="t-etq-s">Abrió en Cajamarca</dt>
            <dd className="hero__cifra">2022</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
