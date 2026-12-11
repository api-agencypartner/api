'use client';
import { useEffect, useRef } from 'react';

// The tile grid used behind section headers in the Figma file, drawn on canvas.
// Tiles near the pointer light up and fade back, and a few tiles twinkle slowly.
export default function Tiles({ theme = 'light', className = '' }: { theme?: 'light' | 'dark'; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const S = 58, G = 3.2, P = S + G;
    let w = 0, h = 0, cols = 0, rows = 0, dpr = 1;
    let base: number[] = [], heat: number[] = [];
    let raf = 0, visible = false, last = 0, scrolledAt = 0;
    const onScroll = () => { scrolledAt = performance.now(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    const mouse = { x: -999, y: -999 };
    const seed = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };

    const resize = () => {
      const r = cv.getBoundingClientRect(); dpr = Math.min(1.25, window.devicePixelRatio || 1);
      w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr;
      cols = Math.ceil(w / P) + 1; rows = Math.ceil(h / P) + 1;
      base = Array.from({ length: cols * rows }, (_, i) => seed(i + 1));
      heat = new Array(cols * rows).fill(0);
      draw(0);
    };
    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const ox = (w - (cols - 1) * P) / 2;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = r * cols + c, b = base[i];
        const tw = reduce ? 0 : Math.max(0, Math.sin(t / 1400 + b * 40)) ** 8 * 0.6;
        const k = Math.min(1, heat[i] + (b > 0.86 ? 0.35 + tw : tw * 0.4));
        const x = ox + c * P, y = r * P;
        if (theme === 'light') {
          const tint = b > 0.7 ? 1 : 0;
          ctx.fillStyle = `rgba(${77 + (255 - 77) * (1 - k * .55)}, ${113 + (255 - 113) * (1 - k * .5)}, 251, ${0.35 + tint * .25 + k * .5})`;
        } else {
          ctx.fillStyle = `rgba(${40 + k * 60}, ${40 + k * 80}, ${44 + k * 200}, ${0.45 + b * .25 + k * .4})`;
        }
        ctx.beginPath(); ctx.roundRect(x, y, S, S, 4); ctx.fill();
      }
    };
    const loop = (t: number) => {
      raf = 0; if (!visible) return;
      // Skip redraws while the page is scrolling, so the canvas never competes with scroll frames.
      if (t - last > 66 && t - scrolledAt > 220) {
        last = t;
        const ox = (w - (cols - 1) * P) / 2;
        for (let i = 0; i < heat.length; i++) heat[i] *= 0.9;
        if (mouse.x > -999) {
          const c0 = Math.floor((mouse.x - ox) / P), r0 = Math.floor(mouse.y / P);
          for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
            const r = r0 + dr, c = c0 + dc; if (r < 0 || c < 0 || r >= rows || c >= cols) continue;
            const d = Math.hypot(dr, dc); heat[r * cols + c] = Math.max(heat[r * cols + c], Math.max(0, 1 - d / 2.6));
          }
        }
        draw(t);
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };
    const host = cv.parentElement!;
    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -999; };
    host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
    io.observe(cv);
    const ro = new ResizeObserver(resize); ro.observe(cv);
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); };
  }, [theme]);
  return <canvas ref={ref} className={'tiles tiles--' + theme + ' ' + className} aria-hidden />;
}
