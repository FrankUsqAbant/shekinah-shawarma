import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export const EASE = 'power3.out';

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let lenisRef: Lenis | null = null;
/** Para pausar el scroll suave cuando se abre el menú o la hoja de WhatsApp. */
export const pausarScroll = (v: boolean) => (v ? lenisRef?.stop() : lenisRef?.start());

/**
 * Movimiento sobrio, con el lenguaje del Figma (04 Interacciones):
 * - Hero: letras de SHEKINÁH suben desde una máscara, filetes carmín se dibujan, la foto se revela y se asienta (1.08 → 1).
 * - [data-reveal]: fundido + 18 px. [data-fila]: filas de carta en cascada. [data-reveal-foto]: recorte vertical.
 * - Trompo (B1–B4): progreso de la sección → anillo rotate(p × 180°) y trompo perspective(800px) rotateY(p × 360°) — vuelta completa para que, con la sección centrada (p≈0,5), el isotipo quede de frente (180°, cara espejada) y no de canto; scrub suavizado.
 * - Cifras 04/05/05 cuentan al entrar.
 * Lenis para scroll suave. Con prefers-reduced-motion no se inicia nada: trompo a 0°, anillo fijo, todo visible.
 */
export function initMotion() {
  const reduced = prefersReducedMotion();
  document.documentElement.classList.toggle('reduce-motion', reduced);
  if (reduced) return () => undefined;

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('motion-on');

  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, autoRaf: false, anchors: { offset: 0 } });
  lenisRef = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const ctx = gsap.context(() => {
    // ---------- Hero
    const tl = gsap.timeline({ defaults: { ease: EASE }, delay: 0.05 });
    tl.fromTo('[data-hero-foto] img', { scale: 1.1 }, { scale: 1, duration: 2, ease: 'power2.out' }, 0)
      .fromTo('[data-hero-foto]', { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut', clearProps: 'clipPath' }, 0)
      .fromTo('[data-letra]', { yPercent: 110 }, { yPercent: 0, duration: 1.05, stagger: 0.055, ease: 'power4.out' }, 0.25)
      .fromTo('[data-filete]', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power3.inOut' }, 0.75)
      .fromTo('[data-hero-in]', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.45);

    // ---------- Revelados generales
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    gsap.utils.toArray<HTMLElement>('.grupo').forEach((g) => {
      const items = g.querySelectorAll('.grupo__head, [data-fila]');
      gsap.fromTo(items, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: EASE, scrollTrigger: { trigger: g, start: 'top 88%', once: true } });
    });
    gsap.utils.toArray<HTMLElement>('[data-reveal-foto]').forEach((el, i) => {
      const img = el.querySelector('img');
      const t = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true }, delay: (i % 3) * 0.1 });
      t.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.inOut', clearProps: 'clipPath' });
      if (img) t.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.4, ease: EASE, clearProps: 'transform' }, 0);
    });

    // ---------- Trompo gira con el scroll (B1 0% → B4 100%)
    const escena = document.querySelector('[data-trompo-escena]');
    if (escena) {
      const sec = escena.closest('section')!;
      const st = { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.9 };
      gsap.fromTo('[data-anillo]', { rotate: 0 }, { rotate: 180, ease: 'none', scrollTrigger: st });
      gsap.fromTo('[data-trompo]', { rotateY: 0 }, { rotateY: 360, ease: 'none', scrollTrigger: { ...st } });
      gsap.fromTo('.trompo__halo', { scale: 0.85, autoAlpha: 0.5 }, { scale: 1.1, autoAlpha: 1, ease: 'none', scrollTrigger: { ...st } });
    }
    gsap.utils.toArray<HTMLElement>('[data-contar]').forEach((el) => {
      const fin = Number(el.dataset.contar);
      const o = { v: 0 };
      gsap.to(o, {
        v: fin,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => (el.textContent = String(Math.round(o.v)).padStart(2, '0')),
      });
    });

    // ---------- Parallax leve de la foto del hero (solo escritorio)
    gsap.matchMedia().add('(min-width: 1100px)', () => {
      gsap.to('[data-hero-foto] picture', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });
    });
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

  return () => {
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
    lenisRef = null;
    document.documentElement.classList.remove('motion-on');
  };
}
