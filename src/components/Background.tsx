import React, { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Fixed animated RGB backdrop + cursor glow, card spotlights and Lenis smooth scrolling.
 */
const Background: React.FC = () => {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = reduce ? null : new Lenis({ duration: 1.15, smoothWheel: true });

    // Smooth-follow cursor for the background glow
    const root = document.documentElement;
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2, x = tx, y = ty;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      const card = (e.target as HTMLElement).closest?.('.card') as HTMLElement | null;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--sx', `${e.clientX - r.left}px`);
        card.style.setProperty('--sy', `${e.clientY - r.top}px`);
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    // Smooth anchor links through Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (a && lenis) { e.preventDefault(); lenis.scrollTo(a.getAttribute('href')!, { offset: 0 }); }
    };
    document.addEventListener('click', onClick);
    (window as unknown as { __lenis?: Lenis | null }).__lenis = lenis;

    let raf = 0;
    const tick = (t: number) => {
      lenis?.raf(t);
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      root.style.setProperty('--mx', `${x}px`);
      root.style.setProperty('--my', `${y}px`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('click', onClick);
      lenis?.destroy();
    };
  }, []);

  return (
    <div className="bg-fx" aria-hidden="true">
      <div className="bg-blob bg-blob-1" />
      <div className="bg-blob bg-blob-2" />
      <div className="bg-blob bg-blob-3" />
      <div className="bg-grid" />
      <div className="bg-cursor" />
      <div className="bg-noise" />
    </div>
  );
};

export default Background;
