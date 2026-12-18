import { useEffect, useRef } from 'react';

/**
 * A slowly turning DNA double helix drawn on a canvas. Base pairs light up in
 * the four nucleotide colours as they rotate to the front. The pointer tilts it
 * a little. Under reduced motion it is drawn once and stays still.
 */
export function DnaHelix({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bases = ['#38D3E8', '#3FD999', '#F2765B', '#F5C451'];
    let w = 0, h = 0, raf = 0, tilt = 0, target = 0;
    let visible = true;

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      tilt += (target - tilt) * 0.05;
      const n = Math.max(18, Math.round(h / 22));
      const amp = Math.min(w * 0.28, 70);
      const cx = w / 2;
      const turn = t / 2600;
      for (let i = 0; i < n; i++) {
        const y = (i + 0.5) * (h / n);
        const a = i * 0.42 + turn;
        const s = Math.sin(a), c = Math.cos(a);
        const lean = (y / h - 0.5) * tilt * 40;
        const x1 = cx + s * amp + lean, x2 = cx - s * amp + lean;
        const front = c > 0;
        // rung
        const g = ctx.createLinearGradient(x1, y, x2, y);
        g.addColorStop(0, bases[i % 4]); g.addColorStop(1, bases[(i + 2) % 4]);
        ctx.strokeStyle = g; ctx.globalAlpha = 0.25 + 0.45 * Math.abs(c); ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
        // backbone beads
        for (const [x, z] of [[x1, c], [x2, -c]] as const) {
          const r = 3.2 + 2.6 * (z + 1) / 2;
          ctx.globalAlpha = 0.35 + 0.6 * (z + 1) / 2;
          ctx.fillStyle = z > 0 ? '#E9FBFF' : '#5FB7C9';
          ctx.shadowColor = '#38D3E8'; ctx.shadowBlur = front ? 12 : 0;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => { if (visible) draw(t); raf = requestAnimationFrame(loop); };
    const onMove = (e: PointerEvent) => { target = (e.clientX / window.innerWidth - 0.5) * 2; };
    const ro = new ResizeObserver(() => { size(); if (still) draw(0); });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    ro.observe(canvas); io.observe(canvas);
    size();
    if (still) draw(0);
    else { raf = requestAnimationFrame(loop); window.addEventListener('pointermove', onMove); }
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', onMove); };
  }, []);

  // A canvas keeps its own height when absolutely placed, so a div sizes it.
  return <div aria-hidden className={className}><canvas ref={ref} className="block size-full" /></div>;
}
