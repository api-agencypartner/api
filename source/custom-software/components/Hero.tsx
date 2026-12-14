'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { CONTACT, HERO, img } from '@/lib/data';
import { Icon, Stars } from './Icons';
import { usePanel } from './Shell';

const BARS = [1143, 1019, 894, 820, 764, 707, 609, 546, 546, 609, 707, 764, 764, 888, 1000];

export function Header() {
  const [stuck, setStuck] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let raf = 0;
    const cases = () => document.querySelector('.cases');
    const run = () => {
      raf = 0;
      setStuck(window.scrollY > 120);
      // Step out of the way while the full-screen project cards are on screen.
      const c = cases();
      if (c) { const r = c.getBoundingClientRect(); setHidden(r.top <= 1 && r.bottom >= window.innerHeight - 1); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={'hdr' + (stuck ? ' is-stuck' : '') + (hidden ? ' is-hidden' : '')}>
      <div className="wrap hdr__in">
        <a href="#top" className="hdr__logo" aria-label="Agency Partner Interactive home"><img src={img('logo.png')} alt="Agency Partner Interactive" width={278} height={56} /></a>
        <div className="hdr__right">
          <a className="hdr__call" href={CONTACT.phoneHref}>
            <span className="hdr__phone"><Icon name="phone" size={18} /></span>
            <span><small>Have questions?</small>{CONTACT.phone}</span>
          </a>
          <button className="btn btn--white" data-cta="header">Book a consultation call</button>
        </div>
      </div>
    </header>
  );
}

function Rotator() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    Promise.all(HERO.images.map((src) => { const im = new Image(); im.src = src; return im.decode().catch(() => {}); })).then(() => setReady(true));
  }, []);
  useEffect(() => {
    if (!ready) return;
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % HERO.images.length), 2600);
    return () => clearInterval(t);
  }, [paused, ready]);
  return (
    <div className="rot" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-label="Recent product work">
      {HERO.images.map((src, k) => (
        <img key={src} src={src} alt="" className={k === i ? 'is-on' : k === (i - 1 + HERO.images.length) % HERO.images.length ? 'is-prev' : ''} loading="eager" decoding="async" fetchPriority={k === 0 ? 'high' : 'low'} />
      ))}
    </div>
  );
}

export default function Hero() {
  const { open } = usePanel();
  const [email, setEmail] = useState('');
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.bars i', { scaleY: 0.2, duration: 1.6, ease: 'expo.out', stagger: { each: 0.04, from: 'center' } });
        gsap.from('.hero__kicker span, .hero__rating, .hero__form, .hero__micro', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.2 });
        gsap.from('.rot', { clipPath: 'inset(0 0 100% 0 round 19px)', duration: 1.2, ease: 'expo.inOut', delay: 0.3 });
        gsap.from('.hero__title .ln > span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.12, delay: 0.35 });
        gsap.from('.hero__badges img', { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.7 });
        gsap.to('.bars', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to('.hero__title', { xPercent: -4, ease: 'none', scrollTrigger: { trigger: '.hero__title', start: 'top 60%', end: 'bottom top', scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="bars" aria-hidden>{BARS.map((h, k) => <i key={k} style={{ height: `${(h / 1143) * 100}%` }} />)}</div>
      <div className="wrap hero__top">
        <div className="hero__copy">
          <p className="hero__kicker">{HERO.kicker.map((l) => <span key={l}>{l.split('+').flatMap((part, i) => i ? [<b key={i} className="hero__plus">+</b>, part] : [part])}</span>)}</p>
          <div className="hero__rating">
            <a href={CONTACT.clutch} className="rate" aria-label="Rated 4.9 from 95 Clutch reviews">
              <span className="rate__logo rate__logo--clutch" aria-hidden><svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="20" fill="#17313B" /><path d="M24.6 25.2a7 7 0 1 1 0-10.4l2.3-2.3a10.3 10.3 0 1 0 0 15z" fill="#fff" /><circle cx="20.4" cy="20" r="3.3" fill="#FF3D2E" /></svg></span>
              <span className="rate__num">4.9 <Stars /></span><span className="rate__src">95 Clutch reviews</span>
            </a>
            <a href={CONTACT.goodfirms} className="rate" aria-label="Rated 4.9 from 56 GoodFirms reviews">
              <span className="rate__logo rate__logo--gf" aria-hidden><svg viewBox="0 0 40 40" width="40" height="40"><path d="M20 2l15 5v12c0 9-6.5 15.6-15 19C11.5 34.6 5 28 5 19V7z" fill="#E7A93A" /><path d="M20 12l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" fill="#fff" /></svg></span>
              <span className="rate__num">4.9 <Stars /></span><span className="rate__src">56 GoodFirms reviews</span>
            </a>
          </div>
          <form className="hero__form" onSubmit={(e) => { e.preventDefault(); open({ email, source: 'hero' }); }}>
            <label className="sr" htmlFor="hero-email">Work email</label>
            <input id="hero-email" type="email" placeholder="Enter your work email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            <button className="btn btn--dark" type="submit"><span className="hide-sm">Book a consultation call</span><span className="show-sm">Book a call</span> <Icon name="arrow" size={18} /></button>
          </form>
          <p className="hero__micro">{HERO.microcopy}</p>
        </div>
        <Rotator />
      </div>
      <div className="hero__display">
        <div className="wrap hero__display-in">
          <h1 className="hero__title">
            <span className="hero__tag">{HERO.tagline[0]}<br />{HERO.tagline[1]}</span>
            <span className="ln ln--1"><span>{HERO.title[0]}</span></span>
            <span className="ln ln--2"><span>{HERO.title[1]}</span></span>
          </h1>
          <div className="hero__badges">{HERO.badges.map((b) => <img key={b.src} src={b.src} alt={b.alt} />)}</div>
        </div>
      </div>
      <div className="logos">
        <p className="logos__h">Trusted by growing companies and established brands</p>
        <div className="marquee" aria-label="Client logos">
          <div className="marquee__track">
            {[0, 1].map((k) => (
              <div className="marquee__set" key={k} aria-hidden={k === 1}>
                {HERO.clients.map((c) => <img key={c.src} src={c.src} alt={k ? '' : c.name} />)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
