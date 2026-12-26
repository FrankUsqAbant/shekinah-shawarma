# Shekináh Shawarma · Detalles del proyecto

[← Volver al inicio](https://github.com/FrankUsqAbant/shekinah-shawarma#readme) · [Abrir la web](https://frankusqabant.github.io/shekinah-shawarma/)

Web para un local de shawarmas de Cajamarca donde el pedido se arma y el mensaje se escribe solo. Está hecha con React 19, TypeScript, Tailwind 4 y Vite 6; el movimiento usa GSAP y Lenis. Es una muestra de diseño: no es el sitio oficial del negocio.

## Qué se puede hacer

- **Armar un shawarma:** una carne, las salsas que quieras y los extras. El total cambia al instante.
- **Ver el mensaje antes de enviarlo:** el pedido se redacta mientras eliges y se abre en WhatsApp.
- **Hacer girar el trompo:** gira al bajar por la página.

Los extras sin precio publicado dicen «Consultar» y no se suman al total.

## Qué hay aquí

```
src/components/    cada parte de la página
src/data/          carta, salsas y extras
src/lib/           armador y movimiento
src/tokens.css     colores, letras y medidas
public/            fotos y letras
docs/              portada animada, foto y esta página
```

## Verla en tu computadora

```bash
npm install
npm run dev
```

Los precios salen de la pizarra del local y son referenciales. La foto principal es una referencia tomada de Google Maps y falta el permiso del negocio.

El código tiene licencia [MIT](../LICENSE). Las fotos y la marca pertenecen al negocio.
