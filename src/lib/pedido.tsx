import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { EXTRAS, PROTEINAS, SALSAS, listaY, soles, waLink } from '../data/negocio';

type Estado = {
  proteina: string;
  salsas: string[];
  extras: string[];
  setProteina: (id: string) => void;
  toggleSalsa: (id: string) => void;
  toggleExtra: (id: string) => void;
  hojaAbierta: boolean;
  setHojaAbierta: (v: boolean) => void;
};

const Ctx = createContext<Estado | null>(null);

export function PedidoProvider({ children }: { children: ReactNode }) {
  // Por defecto (spec A1): pollo + salsa de ajo, que viene con el shawarma.
  const [proteina, setProteina] = useState('pollo');
  const [salsas, setSalsas] = useState<string[]>(['ajo']);
  const [extras, setExtras] = useState<string[]>([]);
  const [hojaAbierta, setHojaAbierta] = useState(false);
  const toggle = (xs: string[], id: string) => (xs.includes(id) ? xs.filter((x) => x !== id) : [...xs, id]);
  const value = useMemo<Estado>(
    () => ({
      proteina,
      salsas,
      extras,
      setProteina,
      toggleSalsa: (id) => setSalsas((xs) => toggle(xs, id)),
      toggleExtra: (id) => setExtras((xs) => toggle(xs, id)),
      hojaAbierta,
      setHojaAbierta,
    }),
    [proteina, salsas, extras, hojaAbierta],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePedido() {
  const c = useContext(Ctx);
  if (!c) throw new Error('usePedido fuera de PedidoProvider');
  const p = PROTEINAS.find((x) => x.id === c.proteina) ?? PROTEINAS[0];
  const salsasSel = SALSAS.filter((s) => c.salsas.includes(s.id));
  const extrasSel = EXTRAS.filter((e) => c.extras.includes(e.id));
  const conPrecio = extrasSel.filter((e) => e.precio !== null);
  const porConfirmar = extrasSel.filter((e) => e.precio === null);
  const totalCent = p.precio + conPrecio.reduce((a, e) => a + (e.precio ?? 0), 0);
  const total = soles(totalCent);
  const salsasTxt = salsasSel.length ? listaY(salsasSel.map((s) => s.nombre.toLowerCase())) : 'sin salsas';
  const extrasTxt = listaY(extrasSel.map((e) => (e.precio === null ? `${e.nombre.toLowerCase()} (precio por confirmar)` : e.nombre.toLowerCase())));
  const totalTxt = `${total}${porConfirmar.length ? ' + extras por confirmar' : ''}`;
  // Spec (04 Interacciones): «Hola Shekináh, quiero 1 shawarma {proteína} con {extras}. Salsas: {salsas}. Total referencial: S/ {total}.»
  const mensaje = `Hola Shekináh, quiero 1 shawarma ${p.frase}${extrasSel.length ? ` con ${extrasTxt}` : ''}. Salsas: ${salsasTxt}. Total referencial: ${totalTxt}.`;
  return {
    ...c,
    p,
    salsasSel,
    extrasSel,
    porConfirmar,
    totalCent,
    total,
    totalTxt,
    mensaje,
    url: waLink(mensaje),
    salsasEtiqueta: salsasSel.length ? capital(salsasTxt) : 'Sin salsas',
  };
}

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
