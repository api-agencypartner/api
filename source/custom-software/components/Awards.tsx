'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AWARDS, PARTNERS } from '@/lib/data';
import { Eyebrow } from './Icons';

const SETS = [
  { id: 'awards', label: 'Awards', items: AWARDS },
  { id: 'partners', label: 'Partners & Compliance', items: PARTNERS },
];

// The section is taller than the screen and its stage sticks to the top (CSS),
// so the tabs switch halfway through without any pinning jump.
export default function Awards() {
  const root = useRef<HTMLElement>(null);
  const [a, setA] = useState(0);
  const live = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1000px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)', () => {
        live.current = true;
        ScrollTrigger.create({
          trigger: root.current, start: 'top top', end: 'bottom bottom',
          onUpdate: (s) => { setA(s.progress > 0.5 ? 1 : 0); root.current?.style.setProperty('--p', s.progress.toFixed(3)); },
        });
        return () => { live.current = false; };
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const pick = (i: number) => {
    if (!live.current) { setA(i); return; }
    const el = root.current!; const top = window.scrollY + el.getBoundingClientRect().top;
    const y = top + (el.offsetHeight - window.innerHeight) * (i ? 0.8 : 0.02);
    const l = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (l) l.scrollTo(y, { duration: 1 }); else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <section className="awd" ref={root} id="awards">
      <div className="awd__stick"><div className="wrap">
        <div className="sec-head sec-head--center awd__head">
          <Eyebrow>Recognition</Eyebrow>
          <h2 className="h2 h2--dark">Awarded, certified and <span className="accent">compliance-ready</span></h2>
        </div>
        <div className="awd__tabs" role="tablist" aria-label="Awards and partners">
          {SETS.map((s, i) => (
            <button key={s.id} role="tab" aria-selected={a === i} aria-controls={'awd-' + s.id} className={a === i ? 'is-on' : ''} onClick={() => pick(i)}>{s.label}</button>
          ))}
          <span className="awd__rail" aria-hidden><i style={{ transform: `translateX(${a * 100}%)` }} /></span>
        </div>
        <div className="awd__stage">
          {SETS.map((s, i) => (
            <div key={s.id} id={'awd-' + s.id} role="tabpanel" className={'awd__grid' + (a === i ? ' is-on' : '')} aria-hidden={a !== i}>
              {s.items.map((x, k) => (
                <article className="award" key={x.t} style={{ transitionDelay: a === i ? `${k * 45}ms` : '0ms' }}>
                  <div className="award__img"><img src={x.img} alt={x.t} loading="lazy" /></div>
                  <h3>{x.t}</h3>
                  <p>{x.r}</p>
                </article>
              ))}
            </div>
          ))}
        </div>
        <div className="awd__progress" aria-hidden><i /></div>
        <div className="awd__cta"><button className="btn btn--blue" data-cta="awards">Work with an award-winning team</button></div>
      </div></div>
    </section>
  );
}
