import { useEffect, useState } from 'react';
import { NEGOCIO, waLink } from '../data/negocio';
import { asset } from '../lib/asset';
import { BotonLink, externo } from './ui';
import { pausarScroll } from '../lib/motion';

const NAV = [
  { href: '#carta', label: 'Carta' },
  { href: '#armador', label: 'Arma tu shawarma' },
  { href: '#trompo', label: 'El trompo' },
  { href: '#visitanos', label: 'Visítanos' },
];

export function Marca({ movil = false }: { movil?: boolean }) {
  return (
    <span className="marca">
      <img className="marca__emblema" src={asset('img/logo.webp')} alt="" width={movil ? 40 : 48} height={movil ? 40 : 48} />
      <span className="marca__wm">
        <span className="marca__shekinah">SHEKINÁH</span>
        <span className="marca__shawarma">Shawarma</span>
      </span>
    </span>
  );
}

export function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-abierto', abierto);
    pausarScroll(abierto);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [abierto]);

  return (
    <header className="cab" data-surface="oscuro">
      <div className="cab__in">
        <a href="#inicio" className="cab__marca" aria-label="Shekináh Shawarma, ir al inicio">
          <Marca />
        </a>
        <nav className="cab__nav" aria-label="Secciones">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="t-nav cab__link">
              {n.label}
            </a>
          ))}
        </nav>
        <BotonLink className="cab__cta" wa href={waLink('Hola Shekináh, quiero hacer un pedido.')} {...externo}>
          Pedir por WhatsApp
        </BotonLink>
        <button
          type="button"
          className="cab__menu"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto((v) => !v)}
        >
          <span className="cab__hamb" aria-hidden="true" data-abierto={abierto} />
        </button>
      </div>
      <div id="menu-movil" className="menu" data-abierto={abierto} hidden={!abierto}>
        <nav aria-label="Secciones (móvil)">
          <ol>
            {NAV.map((n, i) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setAbierto(false)}>
                  <span className="t-etq-s menu__num">0{i + 1}</span>
                  <span className="menu__lbl">{n.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <p className="t-cuerpo-s menu__pie">
          {NEGOCIO.direccion} · {NEGOCIO.barrio}
          <br />
          WhatsApp {NEGOCIO.telefono} · Horario: consulta por WhatsApp
        </p>
      </div>
    </header>
  );
}
