'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SOLUTIONS } from '@/lib/data';
import { Eyebrow, Icon, IconName } from './Icons';
import Illustration from './Illustrations';

export default function Solutions() {
  const [a, setA] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const n = SOLUTIONS.length;

  // On larger screens the section sticks while you scroll and steps through the tabs.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1000px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)', () => {
        st.current = ScrollTrigger.create({
          trigger: root.current, start: 'top top', end: 'bottom bottom',
          onUpdate: (s) => {
            setA((cur) => { const raw = s.progress * n; const nx = Math.min(n - 1, Math.floor(raw)); return nx !== cur && Math.abs(raw - (nx > cur ? nx : cur)) < 0.12 ? cur : nx; });
            root.current?.style.setProperty('--sp', s.progress.toFixed(3));
          },
        });
        return () => { st.current = null; };
      });
    }, root);
    return () => ctx.revert();
  }, [n]);


  // On small screens the tabs sit in a horizontal row: keep the active one in view.
  const rowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = rowRef.current; if (!row || row.scrollWidth <= row.clientWidth + 2) return;
    const t = row.children[a] as HTMLElement | undefined; if (!t) return;
    row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
  }, [a]);

  const pick = (i: number) => {
    const s = st.current;
    if (!s) { setA(i); return; }
    const y = s.start + (s.end - s.start) * ((i + 0.5) / n);
    const l = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (l) l.scrollTo(y, { duration: 0.9 }); else window.scrollTo({ top: y, behavior: 'smooth' });
  };
  const s = SOLUTIONS[a];
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const nx = (i + d + SOLUTIONS.length) % SOLUTIONS.length;
    pick(nx); tabs.current[nx]?.focus();
  };
  return (
    <section className="sol" id="solutions" ref={root}>
      <div className="sol__stick"><div className="wrap">
        <div className="sec-head sec-head--split" data-reveal>
          <div>
            <Eyebrow light>Solutions and expertise</Eyebrow>
            <h2 className="h2">See how we support <span className="accent">your growth</span></h2>
          </div>
          <button className="btn btn--blue" data-cta="solutions">Book a consultation call</button>
        </div>
        <div className="sol__grid">
          <div className="sol__tabs" ref={rowRef} role="tablist" aria-orientation="vertical" aria-label="Solutions">
            {SOLUTIONS.map((x, i) => (
              <button
                key={x.id} role="tab" id={'sol-t-' + x.id} aria-controls="sol-panel" aria-selected={i === a} tabIndex={i === a ? 0 : -1}
                ref={(el) => { tabs.current[i] = el; }} className={'sol__tab' + (i === a ? ' is-on' : '')}
                onClick={() => pick(i)} onKeyDown={(e) => onKey(e, i)}
              >
                <span className="sol__ic"><Icon name={x.id as IconName} size={20} /></span>
                <span className="sol__tt"><strong>{x.title}</strong><small>{x.sub}</small></span>
                <span className="sol__fill" aria-hidden />
              </button>
            ))}
          </div>
          <div className="sol__panel" role="tabpanel" id="sol-panel" aria-labelledby={'sol-t-' + s.id}>
            <div className="sol__top">
              <div className="sol__stack">
                {SOLUTIONS.map((x, i) => (
                  <div key={x.id} className={'sol__text' + (i === a ? ' is-on' : '')} aria-hidden={i !== a}>
                    <h3>{x.title}</h3>
                    <p>{x.body}</p>
                    <button className="link" tabIndex={i === a ? 0 : -1} data-cta="solution-tab" data-service={x.title}>Let’s discuss your {x.id === 'ai' ? 'AI product' : 'product'} <span className="link__arrow"><Icon name="arrow" size={14} /></span></button>
                  </div>
                ))}
              </div>
              <div className="sol__art">
                {SOLUTIONS.map((x, i) => (
                  <div key={x.id} className={'sol__art-i' + (i === a ? ' is-on' : '')} aria-hidden={i !== a}><Illustration kind={x.illus} on={i === a} /></div>
                ))}
              </div>
            </div>
            <div className="sol__chipwrap">
              <p className="sol__chips-h">What’s included</p>
              <div className="sol__stack">
                {SOLUTIONS.map((x, i) => (
                  <div key={x.id} className={'sol__chips' + (i === a ? ' is-on' : '')} aria-hidden={i !== a}>
                    {x.chips.map((c, k) => <span key={c} className="chip" style={{ transitionDelay: i === a ? `${120 + k * 40}ms` : '0ms' }}>{c}</span>)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div></div>
    </section>
  );
}
