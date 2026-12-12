'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { PROCESS, QUALITY } from '@/lib/data';
import { Eyebrow } from './Icons';
import Tiles from './Tiles';

// The route is drawn in the stage's real pixel size, so the line's draw progress
// matches what you see and each step lights up exactly when the line reaches it.
const DX = 312, DY = 111, Y0 = 632;
const fy = (k: number) => Y0 - DY * k;
function route(w: number, h: number) {
  const X = (x: number) => (x * w / 1800).toFixed(1), Y = (y: number) => (y * h / 760).toFixed(1);
  let d = `M${X(40)} ${Y(740)} C${X(110)} ${Y(740)} ${X(100)} ${Y(fy(0))} ${X(150)} ${Y(fy(0))}`;
  for (let k = 0; k < 5; k++) {
    d += ` L${X(310 + DX * k)} ${Y(fy(k))}`;
    if (k < 4) d += ` C${X(372 + DX * k)} ${Y(fy(k))} ${X(403 + DX * k)} ${Y(fy(k + 1))} ${X(465 + DX * k)} ${Y(fy(k + 1))}`;
  }
  return d + ` C${X(1630)} ${Y(fy(4))} ${X(1650)} ${Y(78)} ${X(1730)} ${Y(70)}`;
}

export function Process() {
  const root = useRef<HTMLElement>(null);
  const stair = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) }));
    ro.observe(stair.current!);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!size) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      // Same conditions as the CSS that makes the stage sticky.
      mm.add('(min-width: 1000px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)', () => {
        // Until the line reaches a step, only the faint grey route shows.
        gsap.set('.pstep__txt', { opacity: 0, y: 24 });
        gsap.set('.pstep__pill', { opacity: 0, scale: 0.6 });
        gsap.set('.pstep__hatch', { scaleY: 0 });
        const line = root.current!.querySelector<SVGPathElement>('.proc__line')!;
        const L = line.getTotalLength();
        // Find how far along the route each step's pill sits, so a step appears exactly when the line arrives.
        const stops = PROCESS.map((_, k) => {
          const px = ((150 + DX * k + 238) * size.w) / 1800;
          let lo = 0, hi = L;
          for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (line.getPointAtLength(mid).x < px) lo = mid; else hi = mid; }
          return lo / L;
        });
        const D = 6;
        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        gsap.set('.proc__line, .proc__glow', { attr: { 'stroke-dasharray': `${L} ${L}`, 'stroke-dashoffset': L } });
        tl.to('.proc__line, .proc__glow', { attr: { 'stroke-dashoffset': 0 }, duration: D }, 0);
        stops.forEach((p, k) => {
          const at = p * D - 0.05;
          tl.to(`.pstep--${k} .pstep__pill`, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, at)
            .to(`.pstep--${k} .pstep__txt`, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, at + 0.05)
            .to(`.pstep--${k} .pstep__hatch`, { scaleY: 1, duration: 0.45, ease: 'power2.out' }, at + 0.1);
        });
        tl.to({}, { duration: 0.8 });
        gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.4 } }).add(tl);
      });
    }, root);
    return () => ctx.revert();
  }, [size]);

  const d = size ? route(size.w, size.h) : '';
  return (
    <section className="proc" ref={root} id="process">
      <div className="proc__pin">
        <div className="proc__bg"><Tiles theme="dark" /></div>
        <div className="wrap proc__head sec-head--split">
          <div>
            <Eyebrow light>Process</Eyebrow>
            <h2 className="h2">From idea to launch in <span className="accent">five clear steps</span></h2>
          </div>
          <button className="btn btn--outline" data-cta="process">Let’s discuss your product</button>
        </div>
        <div className="proc__stair" ref={stair}>
          <svg viewBox={size ? `0 0 ${size.w} ${size.h}` : '0 0 1 1'} className="proc__svg" aria-hidden>
            <defs><linearGradient id="pl" x1="0" x2="1" gradientUnits="objectBoundingBox"><stop stopColor="#4D71FB" /><stop offset=".5" stopColor="#8565FC" /><stop offset="1" stopColor="#24D5F6" /></linearGradient></defs>
            <path d={d} className="proc__track" />
            <path d={d} className="proc__glow" />
            <path d={d} className="proc__line" />
          </svg>
          {PROCESS.map((s, k) => (
            <div key={s.n} className={'pstep pstep--' + k} style={{ left: `${((150 + DX * k) / 1800) * 100}%`, top: `${(fy(k) / 760) * 100}%` }}>
              <div className="pstep__txt">
                <p className="pstep__when">{s.n} · {s.when}</p>
                <h3>{s.t}</h3>
                <p className="pstep__d">{s.d}</p>
                <p className="pstep__out"><i />{s.out}</p>
              </div>
              <span className="pstep__hatch" aria-hidden />
              <span className="pstep__pill"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden><path d="M1 1l14 6-6 2-2 6z" fill="#9FC2FF" /></svg>Step {s.n}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Quality() {
  const cards = (k: number) => QUALITY.map((q) => (
    <article className="qcard" key={q.t + k} aria-hidden={k === 1}>
      <img src={q.icon} alt="" width={64} height={64} loading="lazy" />
      <h3>{q.t}</h3>
    </article>
  ));
  return (
    <section className="qe" id="quality">
      <div className="wrap qe__head" data-reveal>
        <div>
          <Eyebrow light>Standards</Eyebrow>
          <h2 className="h2">Quality engineering from first sprint to final release</h2>
          <p className="sec-sub sec-sub--left">Demos hide problems; production finds them. So testing runs inside every sprint, not in a panic the week before launch, and you see the results in every demo.</p>
        </div>
        <button className="btn btn--outline" data-cta="quality">Let’s discuss your product</button>
      </div>
      <div className="qe__marquee" aria-label={'Quality engineering practices: ' + QUALITY.map((q) => q.t).join(', ')}>
        <div className="qe__belt">{cards(0)}{cards(1)}</div>
      </div>
    </section>
  );
}
