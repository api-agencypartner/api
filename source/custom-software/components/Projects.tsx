'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { PROJECTS } from '@/lib/data';
import { Eyebrow, Icon } from './Icons';
import Tiles from './Tiles';

// Stacked case studies. The outer block is N screens tall and its stage sticks to the top,
// so the browser does the pinning (no reparenting, no jumps). One scrubbed timeline slides
// each card up over the last while the previous card eases back and dims.
export default function Projects() {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.case');
        const q = (el: HTMLElement, s: string) => el.querySelector(s);
        gsap.set(cards.slice(1), { yPercent: 100, visibility: 'visible' });
        gsap.set(cards.slice(1).map((c) => q(c, '.case__img')), { scale: 1.22, yPercent: -6 });
        gsap.set(cards.slice(1).map((c) => q(c, '.case__ui')), { autoAlpha: 0, y: 70 });

        let last = 0;
        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        const starts: number[] = [0];
        cards.forEach((c, i) => {
          if (!i) return;
          const prev = cards[i - 1];
          const at = tl.duration() + 0.9; // a short hold on the current card before the next arrives
          starts.push(at + 0.65);
          tl.to(c, { yPercent: 0, duration: 1.3, ease: 'power2.inOut' }, at)
            .to(q(c, '.case__img'), { scale: 1, yPercent: 0, duration: 1.2, ease: 'power1.out' }, at)
            .to(q(prev, '.case__inner'), { scale: 0.9, yPercent: -4, duration: 1, ease: 'power1.inOut' }, at)
            .to(q(prev, '.case__dim'), { opacity: 0.72, duration: 1 }, at)
            .to(q(prev, '.case__ui'), { autoAlpha: 0, duration: 0.45 }, at + 0.1)
            .to(q(c, '.case__ui'), { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, at + 0.6);
        });
        tl.to({}, { duration: 0.5 });

        gsap.timeline({
          scrollTrigger: {
            trigger: wrap.current, start: 'top top', end: 'bottom bottom', scrub: 0.6,
            onUpdate: () => {
              const t = tl.time();
              let a = 0; starts.forEach((s, k) => { if (t >= s) a = k; });
              if (a !== last) { last = a; setActive(a); }
            },
          },
        }).add(tl);
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  const go = (i: number) => {
    const el = wrap.current!; const r = el.getBoundingClientRect();
    const span = el.offsetHeight - window.innerHeight;
    const y = window.scrollY + r.top + (span * i) / (PROJECTS.length - 1 || 1) * 0.97;
    const l = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (l) l.scrollTo(y, { duration: 1.2 }); else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <section className="work" id="work">
      <div className="work__head">
        <Tiles theme="light" />
        <div className="wrap sec-head--split work__row" data-reveal>
          <div>
            <Eyebrow>Projects</Eyebrow>
            <h2 className="h2 h2--dark">Innovative work for <span className="accent">modern businesses</span></h2>
            <p className="work__sub">Five products we designed and engineered, from consumer apps to enterprise trading platforms.</p>
          </div>
          <button className="btn btn--blue" data-cta="projects">Let’s Discuss Your Project</button>
        </div>
      </div>
      <div className="cases" ref={wrap} style={{ '--n': PROJECTS.length } as React.CSSProperties}>
        <div className="cases__stage">
          {PROJECTS.map((p, i) => (
            <article className="case" key={p.name} aria-label={`${p.n} ${p.name}`} style={{ zIndex: i + 1 }}>
              <div className="case__inner">
                <img className="case__img" src={p.img} srcSet={`${p.img} 1920w, ${p.img.replace(/\.webp$/, '-2x.webp')} 3840w`} sizes="100vw" alt={`${p.name} product shown on a device`} loading={i ? 'lazy' : 'eager'} decoding="async" />
                <div className="case__shade" aria-hidden />
                <div className="case__ui">
                  <p className="case__tag">{p.tag}</p>
                  <div className="case__stats">
                    {p.stats.map((s) => (
                      <div key={s.l}><p className="case__v">{s.v}<svg viewBox="0 0 54 56" width="38" height="40" aria-hidden><path d="M8 40l14-14 9 9 16-17M35 18h12v12" fill="none" stroke="#2EE59D" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg></p><p className="case__l">{s.l}</p></div>
                    ))}
                  </div>
                  <div className="case__foot">
                    <div>
                      <p className="case__name"><span>{p.n} —</span> {p.name}</p>
                      <p className="case__desc">{p.desc}</p>
                    </div>
                    <a className="btn btn--outline-white" href={p.href}>View Case Study <Icon name="arrowUR" size={18} /></a>
                  </div>
                </div>
                <div className="case__dim" aria-hidden />
              </div>
            </article>
          ))}
          <ol className="cases__dots" aria-label="Projects">
            {PROJECTS.map((p, k) => (
              <li key={p.name}><button className={k === active ? 'is-on' : ''} onClick={() => go(k)} aria-label={`Go to ${p.name}`} aria-current={k === active} /></li>
            ))}
          </ol>
          <p className="cases__count" aria-hidden><span key={active}>{String(active + 1).padStart(2, '0')}</span> / {String(PROJECTS.length).padStart(2, '0')}</p>
        </div>
      </div>
    </section>
  );
}
