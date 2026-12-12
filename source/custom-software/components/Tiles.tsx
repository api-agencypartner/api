'use client';
import { useEffect, useRef } from 'react';

// The tile grid used behind section headers in the Figma file.
// Drawn once (again only on resize) as a still image with its fade baked in,
// so it costs nothing while the page scrolls.
export default function Tiles({ theme = 'light', className = '' }: { theme?: 'light' | 'dark'; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext('2d')!;
    const S = 58, G = 3.2, P = S + G;
    const seed = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
    let lastW = 0, lastH = 0, t = 0;
    const draw = () => {
      const w = cv.offsetWidth, h = cv.offsetHeight;
      if (!w || !h || (w === lastW && h === lastH)) return;
      lastW = w; lastH = h;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / P) + 1, rows = Math.ceil(h / P) + 1;
      const ox = (w - (cols - 1) * P) / 2;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const b = seed(r * cols + c + 1);
        const k = b > 0.86 ? 0.45 : b > 0.8 ? 0.15 : 0;
        if (theme === 'light') {
          const tint = b > 0.7 ? 1 : 0;
          ctx.fillStyle = `rgba(${77 + (255 - 77) * (1 - k * .55)}, ${113 + (255 - 113) * (1 - k * .5)}, 251, ${0.35 + tint * .25 + k * .5})`;
        } else {
          ctx.fillStyle = `rgba(${40 + k * 60}, ${40 + k * 80}, ${44 + k * 200}, ${0.45 + b * .25 + k * .4})`;
        }
        ctx.beginPath(); ctx.roundRect(ox + c * P, r * P, S, S, 4); ctx.fill();
      }
      // Fade out downwards (what the CSS mask used to do).
      const g = ctx.createLinearGradient(0, 0, 0, h);
      if (theme === 'light') { g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.45, 'rgba(0,0,0,.2)'); g.addColorStop(.85, 'rgba(0,0,0,0)'); }
      else { g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.7, 'rgba(0,0,0,0)'); }
      ctx.globalCompositeOperation = 'destination-in'; ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
    };
    draw();
    const ro = new ResizeObserver(() => { clearTimeout(t); t = window.setTimeout(draw, 150); });
    ro.observe(cv);
    return () => { ro.disconnect(); clearTimeout(t); };
  }, [theme]);
  return <canvas ref={ref} className={'tiles tiles--' + theme + ' ' + className} aria-hidden />;
}
