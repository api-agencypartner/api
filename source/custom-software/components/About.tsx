'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT } from '@/lib/data';
import { Eyebrow, Icon, IconName } from './Icons';

function Counter({ to, dec = 0, run }: { to: number; dec?: number; run: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return; }
    const o = { v: 0 };
    const tw = gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', onUpdate: () => setV(o.v) });
    return () => { tw.kill(); };
  }, [run, to]);
  return <>{v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })}</>;
}

export function Stripe() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current!; let x = 0, dir = -1, boost = 0, raf = 0, w = 0;
    const measure = () => { w = (el.firstElementChild as HTMLElement).offsetWidth; };
    measure(); window.addEventListener('resize', measure);
    const st = ScrollTrigger.create({ onUpdate: (s) => { dir = s.direction === 1 ? -1 : 1; boost = Math.min(18, Math.abs(s.getVelocity()) / 120); } });
    let vis = true;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(f); }); io.observe(el.parentElement!);
    const f = () => { if (!vis) { raf = 0; return; } x += dir * (1.1 + boost); boost *= 0.92; if (x <= -w) x += w; if (x > 0) x -= w; el.style.transform = `translate3d(${x}px,0,0)`; raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
    return () => { io.disconnect(); cancelAnimationFrame(raf); st.kill(); window.removeEventListener('resize', measure); };
  }, []);
  const set = ABOUT.stripe.map((s) => <span key={s}><i aria-hidden>•</i>/{s}</span>);
  return (
    <div className="stripe" aria-label={ABOUT.stripe.join(', ')}>
      <div className="stripe__track" ref={ref} aria-hidden>
        <div className="stripe__set">{set}</div><div className="stripe__set">{set}</div><div className="stripe__set">{set}</div>
      </div>
    </div>
  );
}

export default function About() {
  const root = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('.about__h .w', { opacity: 0.18 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: '.about__h', start: 'top 80%', end: 'bottom 45%', scrub: true } });
        // Cards slide in from the left one after another, tied to scroll, and settle in a row that fits the screen.
        gsap.fromTo('.stat', { xPercent: -45, opacity: 0 }, {
          xPercent: 0, opacity: 1, ease: 'power2.out', stagger: 0.18,
          scrollTrigger: { trigger: '.stats', start: 'top 92%', end: 'top 45%', scrub: 0.5, onEnter: () => setRun(true) },
        });
      });
      mm.add('(prefers-reduced-motion: reduce)', () => setRun(true));
    }, root);
    return () => ctx.revert();
  }, []);

  const move = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const words = (t: string, accent = false, lead = false) => t.split(/(\s+)/).map((w, i) => w.trim() ? <span key={i} className={'w' + (accent ? ' accent' : '') + (lead ? ' lead' : '')}>{w}</span> : w);

  return (
    <section className="about" ref={root} id="about">
      <div className="about__grid" aria-hidden />
      <div className="wrap about__in">
        <Eyebrow light>About us</Eyebrow>
        <h2 className="about__h">
          {words(ABOUT.lead, false, true)}
          {ABOUT.rest.map((r, i) => <span key={i}>{words(r.t, r.a)}</span>)}
        </h2>
      </div>
      <div className="stats">
        {ABOUT.stats.map((s) => (
          <article className="stat" key={s.label} onPointerMove={move}>
            <span className="stat__ic"><Icon name={s.icon as IconName} size={22} /></span>
            <p className="stat__v"><Counter to={s.value} dec={s.dec} run={run} /><sup>{s.suffix}</sup></p>
            <p className="stat__l"><i />{s.label}</p>
          </article>
        ))}
      </div>
      <Stripe />
    </section>
  );
}
