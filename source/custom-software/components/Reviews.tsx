'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CONTACT, REVIEWS, img } from '@/lib/data';
import { Eyebrow, Icon, Stars } from './Icons';
import Tiles from './Tiles';

export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 900px)', () => {
        gsap.utils.toArray<HTMLElement>('.rv').forEach((c, i) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 82%' } });
          tl.from(c, { x: 160 + i * 40, opacity: 0, duration: 1.1, ease: 'expo.out' })
            .from(c.querySelector('.rv__logo img'), { scale: 1.2, duration: 1.2, ease: 'power3.out' }, 0)
            .add(() => c.classList.add('is-lit'), 0.5)
            .from(c.querySelectorAll('.rv__person > *'), { y: 16, opacity: 0, stagger: 0.07, duration: 0.6 }, 0.35);
        });
      });
      mm.add('(prefers-reduced-motion: reduce), (max-width: 899px)', () => {
        document.querySelectorAll('.rv').forEach((c) => c.classList.add('is-lit'));
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="rvs" ref={root} id="reviews">
      <Tiles theme="light" />
      <div className="wrap">
        <div className="sec-head sec-head--split" data-reveal>
          <div>
            <Eyebrow>Verified on Clutch</Eyebrow>
            <h2 className="h2 h2--dark">A trusted global partner for <span className="accent">quality</span> and <span className="accent">on-time delivery</span></h2>
          </div>
          <div className="rvs__cta">
            <a className="rvs__score" href={CONTACT.clutch}>
              <img className="rvs__logo" src={img('clutch-word.png')} alt="Clutch" /><i className="rvs__div" aria-hidden /><strong>4.9</strong><span><Stars /><small>Average from 95 Clutch reviews</small></span>
            </a>
          </div>
        </div>
        <div className="rv-list">
          {REVIEWS.map((r, i) => (
            <figure className={'rv rv--' + i} key={r.name}>
              <div className="rv__logo"><img src={r.logo} alt={r.brand} loading="lazy" /></div>
              <div className="rv__body">
                <blockquote>“{r.quote.map((q, k) => q.a ? <mark key={k}>{q.t}</mark> : <span key={k}>{q.t}</span>)}”</blockquote>
                <div className="rv__meta">
                  <p className="rv__stat"><strong>{r.stat}</strong><sup>%</sup><small>{r.statL}</small></p>
                  <img className="rv__clutch" src={img('clutch-word.png')} alt="Clutch review" />
                </div>
              </div>
              <figcaption className="rv__person">
                <img src={r.avatar} alt="" width={64} height={64} />
                <p className="rv__name">{r.name}</p>
                <p className="rv__role">{r.role}</p>
                <Stars />
                <a className="btn btn--line" href={r.href}>View case study</a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
