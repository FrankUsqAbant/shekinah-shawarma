import { NEGOCIO, waLink } from '../data/negocio';
import { asset } from '../lib/asset';
import { externo } from './ui';

export function Pie() {
  return (
    <footer className="pie" data-surface="oscuro">
      <div className="wrap">
        <div className="pie__sup">
          <div className="pie__marca">
            <img src={asset('img/logo.webp')} alt="Logo de Shekináh Shawarma" width={96} height={96} loading="lazy" />
            <p className="t-ital-m pie__lema">El real shawarma de Cajamarca.</p>
          </div>
          <div className="pie__cols">
            <div>
              <p className="t-etq-s pie__tit">Visítanos</p>
              <ul className="t-cuerpo-m pie__lista">
                <li>{NEGOCIO.direccion}</li>
                <li>Barrio San Sebastián</li>
                <li>Cajamarca</li>
              </ul>
            </div>
            <div>
              <p className="t-etq-s pie__tit">Pedidos</p>
              <ul className="t-cuerpo-m pie__lista">
                <li>
                  <a href={waLink()} {...externo}>WhatsApp {NEGOCIO.telefono}</a>
                </li>
                <li>Horario por confirmar</li>
              </ul>
            </div>
            <div>
              <p className="t-etq-s pie__tit">Síguenos</p>
              <ul className="t-cuerpo-m pie__redes">
                <li><a href={NEGOCIO.instagram} {...externo}>Instagram</a></li>
                <li><a href={NEGOCIO.tiktok} {...externo}>TikTok</a></li>
                <li><a href={NEGOCIO.facebook} {...externo}>Facebook</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="pie__legal t-cuerpo-s">
          <p>
            © 2026 Shekináh Shawarma · {NEGOCIO.legalEjemplo.razon} · RUC {NEGOCIO.legalEjemplo.ruc}{' '}
            <span className="pie__ejemplo t-etq-s" title="Razón social y RUC ficticios de demostración, no son los datos del negocio">datos de ejemplo</span>
          </p>
          <p>
            Fotos: negocio y Google Maps ·{' '}
            <a href={NEGOCIO.demoUrl} {...externo} className="pie__demo">
              Demo de diseño por abanto.dev · no es el sitio oficial
            </a>
          </p>
        </div>
      </div>
      <div className="pie__franja t-etq-s">
        <span className="franja__punto" aria-hidden="true" />
        <a href={NEGOCIO.demoUrl} {...externo}>Demo de diseño por abanto.dev · no es el sitio oficial</a>
      </div>
    </footer>
  );
}
