'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INDUSTRIES, TECH } from '@/lib/data';
import { Eyebrow, Icon, IconName, TechIcon } from './Icons';
import Tiles from './Tiles';

export function Industries() {
  const [a, setA] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const n = INDUSTRIES.length;
  // Warm all industry images once the hero has loaded, so switching panels never waits on the network.
  useEffect(() => {
    const warm = () => INDUSTRIES.forEach((x) => { const im = new Image(); im.decoding = 'async'; im.src = x.img; im.decode?.().catch(() => {}); });
    if (document.readyState === 'complete') warm(); else window.addEventListener('load', warm, { once: true });
  }, []);
  // On desktop the section holds still while scrolling moves through the industries, like the Tech tabs.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1000px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => {
        st.current = ScrollTrigger.create({
          trigger: root.current, start: 'top top', end: 'bottom bottom',
          onUpdate: (s) => setA((cur) => { const raw = s.progress * n; const nx = Math.min(n - 1, Math.floor(raw)); return nx !== cur && Math.abs(raw - (nx > cur ? nx : cur)) < 0.12 ? cur : nx; }),
        });
        return () => { st.current = null; };
      });
    }, root);
    return () => ctx.revert();
  }, [n]);
  // A click still opens an industry: on desktop it scrolls to that industry's stretch so scroll and click agree.
  const pick = (i: number) => {
    const s = st.current;
    if (!s) { setA(i); return; }
    const y = s.start + (s.end - s.start) * ((i + 0.5) / n);
    const l = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (l) l.scrollTo(y, { duration: 0.9 }); else window.scrollTo({ top: y, behavior: 'smooth' });
  };
  return (
    <div className="ind" id="industries" ref={root}>
      <div className="ind__stick">
      <div className="ind__bg"><Tiles theme="dark" /></div>
      <div className="wrap">
        <div className="sec-head sec-head--split" data-reveal>
          <div>
            <Eyebrow light>Speciality</Eyebrow>
            <h2 className="h2">Industries</h2>
            <p className="sec-sub sec-sub--left">From healthcare to professional services, we have built the kind of software your company needs, and we know the rules it has to follow.</p>
          </div>
          <button className="btn btn--line-dark" data-cta="industries">Let’s Discuss Your Product</button>
        </div>
        <div className="acc" data-reveal>
          {INDUSTRIES.map((x, i) => {
            const on = i === a;
            return (
              <div key={x.name} className={'acc__item' + (on ? ' is-on' : '')}>
                <button className="acc__btn" aria-expanded={on} aria-controls={'ind-' + i} onClick={() => pick(i)}>
                  <span className="acc__n">Industry {x.n}</span>
                  <span className="acc__pm" aria-hidden><Icon name={on ? 'minus' : 'plus'} size={16} /></span>
                  <span className="acc__v">{x.name}</span>
                </button>
                <div className="acc__body" id={'ind-' + i} role="region" aria-label={x.name}>
                  <div className="acc__img"><img src={x.img} alt="" loading="eager" decoding="async" fetchPriority={i === a ? 'high' : 'low'} /></div>
                  <h3>{x.name}</h3>
                  <p>{x.line}</p>
                  <div className="acc__tags">{x.tags.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </div>
  );
}

export function TechStack() {
  const [a, setA] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const n = TECH.length;
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1000px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)', () => {
        st.current = ScrollTrigger.create({
          trigger: root.current, start: 'top top', end: 'bottom bottom',
          onUpdate: (s) => { setA((cur) => { const raw = s.progress * n; const nx = Math.min(n - 1, Math.floor(raw)); return nx !== cur && Math.abs(raw - (nx > cur ? nx : cur)) < 0.12 ? cur : nx; }); root.current?.style.setProperty('--tp', s.progress.toFixed(3)); },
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
  return (
    <div className="tech" id="tech" ref={root}>
      <div className="tech__stick"><div className="wrap">
        <div className="sec-head sec-head--split" data-reveal>
          <div>
            <Eyebrow light>Tools &amp; technologies</Eyebrow>
            <h2 className="h2">Tech Stack</h2>
            <p className="sec-sub sec-sub--left">Proven, well-supported technologies chosen for your product, your team and your budget. Never for hype.</p>
          </div>
          <button className="btn btn--line-dark" data-cta="tech">Let’s Discuss Your Product</button>
        </div>
        <div className="sol__grid tech__grid">
          <div className="sol__tabs" ref={rowRef} role="tablist" aria-orientation="vertical" aria-label="Technology areas">
            {TECH.map((x, i) => (
              <button key={x.id} role="tab" aria-selected={i === a} aria-controls="tech-panel" className={'sol__tab sol__tab--plain' + (i === a ? ' is-on' : '')} onClick={() => pick(i)}>
                <span className="sol__ic"><Icon name={x.icon as IconName} size={20} /></span>
                <span className="sol__tt"><strong>{x.title}</strong></span>
                <span className="sol__count">{x.groups.reduce((m, g) => m + g.items.length, 0)}</span>
                <span className="sol__fill" aria-hidden />
              </button>
            ))}
          </div>
          <div className="sol__stack tech__stack" role="tabpanel" id="tech-panel">
            {TECH.map((t, ti) => (
              <div className={'tech__panel' + (ti === a ? ' is-on' : '')} key={t.id} aria-hidden={ti !== a}>
                {t.groups.map((g, gi) => (
                  <div className="tech__group" key={g.title}>
                    <h3>{g.title}</h3>
                    <div className="tech__chips">
                      {g.items.map((it, k) => (
                        <span className="tchip" key={it.name + k} style={{ transitionDelay: ti === a ? `${gi * 80 + k * 25}ms` : '0ms' }}><TechIcon t={it} /> {it.name}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div></div>
    </div>
  );
}
