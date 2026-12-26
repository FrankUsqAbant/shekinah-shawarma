import { useEffect } from 'react';
import { Franja } from './components/Franja';
import { Cabecera } from './components/Cabecera';
import { Hero } from './components/Hero';
import { Carta } from './components/Carta';
import { Trompo } from './components/Trompo';
import { Armador } from './components/Armador';
import { Galeria } from './components/Galeria';
import { Visitanos } from './components/Visitanos';
import { Pie } from './components/Pie';
import { BarraMovil, HojaWhatsApp } from './components/BarraMovil';
import { PedidoProvider } from './lib/pedido';
import { abrirEnlace } from './lib/enlace';
import { initMotion } from './lib/motion';

export default function App() {
  useEffect(() => initMotion(), []);
  useEffect(() => abrirEnlace(), []);
  return (
    <PedidoProvider>
      <a className="saltar" href="#carta">Saltar a la carta</a>
      <div className="arriba">
        <Franja />
        <Cabecera />
      </div>
      <main>
        <Hero />
        <Carta />
        <Trompo />
        <Armador />
        <Galeria />
        <Visitanos />
      </main>
      <Pie />
      <BarraMovil />
      <HojaWhatsApp />
    </PedidoProvider>
  );
}
