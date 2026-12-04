/**
 * Datos de Shekináh Shawarma. Única fuente: /workspace/demos-negocios/shekinah-shawarma/INFO.md (3-dic-2026).
 * Precios: pizarras de la fachada (fecha de la foto por confirmar) → referenciales, sin corregir.
 * «Consultar» = precio no visible o por confirmar. Nada inventado.
 */
export const NEGOCIO = {
  nombre: 'Shekináh Shawarma',
  lema: 'El real shawarma de Cajamarca.',
  telefono: '940 249 371',
  whatsapp: '51940249371', // mismo número público en Maps, pizarras y piezas del negocio (INFO.md §2)
  direccion: 'Jr. Cinco Esquinas 567',
  barrio: 'Barrio San Sebastián, Cajamarca',
  coords: { lat: -7.159747, lng: -78.514757, texto: '7°09′35″ S · 78°30′53″ O' },
  maps: 'https://www.google.com/maps/search/?api=1&query=-7.159747%2C-78.514757',
  instagram: 'https://www.instagram.com/shekinahshawarma/',
  tiktok: 'https://www.tiktok.com/@shekinahshawarma',
  facebook: 'https://www.facebook.com/100342759476385',
  horario: 'Consulta por WhatsApp',
  // Pie: datos legales FICTICIOS de demostración (indicación de Frank). No son los del negocio.
  legalEjemplo: { razon: 'Brasa Oriental Servicios S.A.C.', ruc: '20000000001' },
  demoUrl: 'https://frank-abanto.pages.dev/',
} as const;

export const waLink = (texto?: string) =>
  `https://wa.me/${NEGOCIO.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;

export type Fila = { nombre: string; precio: string | null; detalle?: string };
export type Grupo = { titulo: string; nota?: string; filas?: Fila[]; lista?: string };

export const CARTA: Grupo[][] = [
  [
    {
      titulo: 'Shawarmas',
      nota: 'Con lechuga, pepinillo, tomate, cebolla y salsa de ajo.',
      filas: [
        { nombre: 'Pollo', precio: 'S/ 11,90' },
        { nombre: 'Res', precio: 'S/ 13,90' },
        { nombre: 'Mixto', precio: 'S/ 12,90' },
        { nombre: 'Vegetariano', precio: 'S/ 13,90' },
      ],
    },
    { titulo: 'Salsas', nota: 'Sin precio en la pizarra.', lista: 'Ajo · Aceituna · Ají · Mayonesa · Ají picante' },
    {
      titulo: 'Extras',
      filas: [
        { nombre: 'Piña', precio: 'S/ 1,00' },
        { nombre: 'Queso cheddar', precio: 'S/ 2,00' },
        { nombre: 'Tocino', precio: 'S/ 2,50' },
        { nombre: 'Papas al hilo', precio: null },
        { nombre: 'Pepinillos encurtidos', precio: null },
      ],
    },
  ],
  [
    {
      titulo: 'De la casa',
      filas: [
        { nombre: 'Kaftas', precio: null },
        { nombre: 'Tortilla de falafel', precio: null },
        { nombre: 'Hummus cajamarquino', precio: null },
        { nombre: 'Limonada árabe', precio: null },
      ],
    },
    {
      titulo: 'Frescos',
      filas: [
        { nombre: 'Naranja', precio: 'S/ 6,50' },
        { nombre: 'Piña', precio: 'S/ 7,00' },
        { nombre: 'Maracuyá-mango', precio: 'S/ 8,50' },
      ],
    },
    {
      titulo: 'Batidos',
      filas: [
        { nombre: 'Mango', precio: 'S/ 14,00' },
        { nombre: 'Fresa', precio: 'S/ 15,00' },
        // Ajuste de Abanto: el céntimo es ilegible en la pizarra (13,50 o 13,20) → «Consultar».
        { nombre: 'Durazno', precio: null },
      ],
    },
  ],
  [
    {
      titulo: 'Calientes',
      filas: [
        { nombre: 'Calientito Cajamarquino', precio: null, detalle: 'Aromático, especiado y servido bien caliente.' },
        { nombre: 'Chocolate', precio: null },
        { nombre: 'Café pasado', precio: null },
      ],
    },
    { titulo: 'Postres', filas: [{ nombre: 'Tartaleta de frutas', precio: null }] },
  ],
];

/** Armador: montos en céntimos para sumar sin errores de coma flotante. */
export type Proteina = { id: string; nombre: string; frase: string; precio: number };
export const PROTEINAS: Proteina[] = [
  { id: 'pollo', nombre: 'Pollo', frase: 'de pollo', precio: 1190 },
  { id: 'res', nombre: 'Res', frase: 'de res', precio: 1390 },
  { id: 'mixto', nombre: 'Mixto', frase: 'mixto', precio: 1290 },
  { id: 'vegetariano', nombre: 'Vegetariano', frase: 'vegetariano', precio: 1390 },
];
export type Salsa = { id: string; nombre: string; nota?: string };
export const SALSAS: Salsa[] = [
  { id: 'ajo', nombre: 'Ajo', nota: 'Viene con el shawarma' },
  { id: 'aceituna', nombre: 'Aceituna' },
  { id: 'aji', nombre: 'Ají' },
  { id: 'mayonesa', nombre: 'Mayonesa' },
  { id: 'aji-picante', nombre: 'Ají picante' },
];
export type Extra = { id: string; nombre: string; precio: number | null };
export const EXTRAS: Extra[] = [
  { id: 'pina', nombre: 'Piña', precio: 100 },
  { id: 'cheddar', nombre: 'Queso cheddar', precio: 200 },
  { id: 'tocino', nombre: 'Tocino', precio: 250 },
  { id: 'papas', nombre: 'Papas al hilo', precio: null },
  { id: 'pepinillos', nombre: 'Pepinillos encurtidos', precio: null },
];

/** «S/ 17,40»: coma decimal (Intl es-PE pone punto). */
export const soles = (cent: number) => {
  const s = (cent / 100).toFixed(2).replace('.', ',');
  return `S/ ${s}`;
};

export const listaY = (xs: string[]) =>
  xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}`;
