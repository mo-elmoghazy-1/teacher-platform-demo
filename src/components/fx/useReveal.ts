import { useEffect } from 'react';

/** Adds the "in" class to every .reveal element once it scrolls into view. */
export function useReveal(dep?: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

/** Counts a number up from 0 when it first shows. */
export function countUp(el: HTMLElement | null, to: number) {
  if (!el || el.dataset.done) return;
  el.dataset.done = '1';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = String(to); return; }
  const start = performance.now();
  const step = (t: number) => {
    const p = Math.min(1, (t - start) / 1100);
    el.textContent = String(Math.round(to * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
