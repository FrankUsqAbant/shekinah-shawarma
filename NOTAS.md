# Shekináh Shawarma — demo de diseño (abanto.dev)

> Demo de diseño por abanto.dev · **no es el sitio oficial**. La franja (arriba y en el pie) enlaza a https://frank-abanto.pages.dev/ (nunca a abanto.dev).
> Estado: **solo local**. No publicar en GitHub hasta el OK explícito de Frank (ver «Fotos»).

## Stack
- Vite 6 + React 19 + TypeScript + Tailwind 4. GSAP + ScrollTrigger + Lenis; todo se apaga con `prefers-reduced-motion`.
- Base de GitHub Pages: `/shekinah-shawarma/` (sobreescribible con `VITE_BASE`). En `npm run dev` la base es `/` y sirve en **:5175** (`vite --port 5175 --strictPort`).
- `npm run build` → `dist/` + `404.html`. `npm run preview` → :4175 bajo `/shekinah-shawarma/`.
- Tokens en `src/tokens.css` (primitivos + superficie con modos `[data-surface="oscuro"|"claro"]`, espaciado, radios, alturas). Datos en `src/data/negocio.ts`. Lógica del armador en `src/lib/pedido.tsx`. Movimiento en `src/lib/motion.ts`.
- Fuentes self-hosted en `public/fonts/` (Bodoni Moda variable wght+opsz, normal e itálica; Instrument Sans 400/500/600; licencias OFL incluidas). Sin Google Fonts externo.

## Fuente de diseño
Figma de Artemisa: https://www.figma.com/design/WauX7VfG01MonBjDHpJBYR
- Escritorio 1440: 8:116 · Móvil 390: 12:2 · Primera pantalla con barra fija: 14:264
- Armador A1–A5: 14:527 → 14:1097 · Trompo B1–B4: 16:268…16:451 · Estados 16:520 / 16:610 · Handoff 18:11 · Notas 19:2
- Breakpoints: móvil < 768 · tablet 768–1099 (carta a 2 columnas, barra fija aún visible) · escritorio ≥ 1100 (layout del frame 1440; contenido máx. 1280).

## Ajustes de Abanto sobre el diseño
1. Cita de reseña **anónima**: «Reseña en Google · may-2026» (sin nombre de pila).
2. Batido de durazno → **«Consultar»** (céntimo ilegible en la pizarra: 13,50 o 13,20).
3. Se mantienen todos los «Consultar» de Artemisa. Horario **«Por confirmar»** sin días ni horas.
4. Pie: razón social y RUC **ficticios** «Brasa Oriental Servicios S.A.C. · RUC 20000000001», con la etiqueta visible «datos de ejemplo».

## Datos (solo INFO.md, 3-dic-2026)
- Jr. Cinco Esquinas 567, Barrio San Sebastián, Cajamarca (-7.159747, -78.514757). Teléfono y WhatsApp +51 940 249 371: es el número público del negocio (Maps, pizarras de la fachada con globo de chat, pieza de Instagram con icono de WhatsApp) → `wa.me/51940249371`.
- 4,7 ★ · 72 reseñas en Google Maps (consulta Places del 3-dic-2026; cambia con el tiempo). Inicio de actividades 2022 (SUNAT).
- Precios de la pizarra de la fachada, **referenciales** (fecha de la foto por confirmar), sin corregir: el mixto (12,90) sale más barato que el de res (13,90) tal como está escrito.

### Por confirmar con el negocio
- Horario oficial (Maps sugiere lun–jue y dom 18:00–22:00, vie cerrado, sáb 18:30–23:00; no se muestra).
- Vigencia de todos los precios y si el mixto cuesta menos que el de res.
- Precios de kaftas, tortilla de falafel, hummus, limonada árabe, Calientito, chocolate, café pasado, tartaleta, papas al hilo, pepinillos y batido de durazno.
- Delivery (cobertura y tarifa) y formas de pago (fuentes contradictorias).
- Eslogan oficial («El real shawarma de Cajamarca» viene de la bio de TikTok; «Sabores que conectan», de un reel).
- Logo vectorial y tipografías oficiales.

## Fotos (`public/img/`, WebP)
- **hero-tres.webp / hero-tres-m.webp — PENDIENTE DECISIÓN DE FRANK ANTES DE PUBLICAR.** Tres shawarmas en el papel de la marca (863×1080), vía Wanderlog, que agrega fotos de Google Maps; **autor no firmado**. Se usa solo en la demo local. Para la versión pública: permiso del negocio u original propio. El pie de la foto dice «vía Google Maps» (no «foto del negocio») para no atribuirla mal. Comentario igual en `src/components/Hero.tsx`.
- vegetariano / kaftas / bebida: portadas de reels de Instagram del propio negocio (resolución de portada, ≤ 640 px de ancho; se muestran a ≤ 405 px). En pantallas 2x se ven algo blandas: pedir originales.
- logo.webp / favicon: avatar de Facebook del negocio (raster). trompo.webp: isotipo recortado del logo con fondo transparente (lo preparó Artemisa).
- A partir de ~1600 px de ancho la foto del hero (863 px de origen) se amplía ~1,1–1,3× en su mitad de pantalla: se nota poco con el velo, pero con el original del negocio quedaría nítida.
- No se usan: fotos de terceros (interior, fachada, torta) ni las pizarras.

## Interacciones
- **Armador** (A1–A5): proteína (radio) + salsas (checkbox, sin costo) + extras (checkbox). Total vivo = proteína + extras con precio; extras «Consultar» añaden «+ extras por confirmar». Coma decimal («S/ 17,40»). `aria-live` en el ticket y la barra.
- **WhatsApp**: `https://wa.me/51940249371?text=` + `encodeURIComponent(mensaje)`. Mensaje: «Hola Shekináh, quiero 1 shawarma {proteína} con {extras}. Salsas: {salsas}. Total referencial: S/ {total}.» (verificado: mixto + cheddar + tocino + ajo y ají → S/ 17,40, URL idéntica a la del prototipo del Figma).
- **Barra fija móvil** (< 1100 px) con total vivo → abre la **hoja A5** (Esc / velo / «Seguir editando» la cierran, foco atrapado).
- **Trompo**: ScrollTrigger con scrub sobre la sección: anillo `rotate(p × 180°)`, trompo `perspective(800px) rotateY(p × 360°)`. Cambio respecto al spec (p × 180°): con 180° el isotipo quedaba de canto justo cuando la sección está centrada; con la vuelta completa queda de frente en el centro.
- Hero con revelado de letras, filetes y foto; cifras 04/05/05 cuentan; filas de carta en cascada; fotos con recorte; hover/foco según 16:520 y 16:610.

## Diferencias con el Figma (conocidas)
- Estado inicial del armador = pollo + ajo (spec A1); el frame de escritorio muestra el ejemplo mixto + cheddar + tocino.
- En móvil no se pliegan los pasos en una «fila resumen con cambiar» (nota opcional del spec).
- Pie de foto del hero: «vía Google Maps» en lugar de «foto del negocio». Créditos del pie: «Fotos: negocio y Google Maps».
- Se añadió una franja de demo también al final del pie (encargo de Abanto) y la etiqueta «datos de ejemplo».

## QA (3-dic-2026)
- `npm run build` OK. Sin errores de consola. Sin desborde horizontal en 360, 390, 768, 1100, 1440 y 1920.
- Armador probado: pollo 11,90 → mixto 12,90 → + cheddar 14,90 → + tocino 17,40; con papas y piña: 18,40 + extras por confirmar. Teclado (flechas en radios) OK.
