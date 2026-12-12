'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SidePanel from './SidePanel';

gsap.registerPlugin(ScrollTrigger);

type PanelOpts = { email?: string; service?: string; source?: string };
const Ctx = createContext<{ open: (o?: PanelOpts) => void }>({ open: () => {} });
export const usePanel = () => useContext(Ctx);

export default function Shell({ children }: { children: React.ReactNode }) {
  const [panel, setPanel] = useState<PanelOpts | null>(null);
  const open = useCallback((o: PanelOpts = {}) => setPanel(o), []);

  // Smooth scroll, kept in step with ScrollTrigger. Off for reduced motion.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('js');
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
    (window as unknown as { __lenis: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  // Recalculate every scroll animation once fonts and images have settled the layout,
  // and again whenever the page height changes, so triggers never fire early or late.
  useEffect(() => {
    let t = 0;
    const refresh = () => { clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 120); };
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    const ro = new ResizeObserver(refresh); ro.observe(document.body);
    return () => { window.removeEventListener('load', refresh); ro.disconnect(); clearTimeout(t); };
  }, []);

  // Pause page scroll while the side panel is open.
  useEffect(() => {
    const l = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (panel) { l?.stop(); document.documentElement.style.overflow = 'hidden'; }
    else { l?.start(); document.documentElement.style.overflow = ''; }
  }, [panel]);

  // Generic reveal-on-scroll for anything marked data-reveal.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Every link to another site opens in a new tab. Marked once, and again at click time
  // for links rendered later, so nothing runs while the page scrolls.
  useEffect(() => {
    const set = (a: HTMLAnchorElement) => { if (a.target !== '_blank') { a.target = '_blank'; a.rel = 'noopener noreferrer'; } };
    document.querySelectorAll<HTMLAnchorElement>('a[href^="http"]').forEach(set);
    const onDown = (e: Event) => { const a = (e.target as HTMLElement).closest?.('a[href^="http"]') as HTMLAnchorElement | null; if (a) set(a); };
    document.addEventListener('pointerdown', onDown, true); document.addEventListener('keydown', onDown, true);
    return () => { document.removeEventListener('pointerdown', onDown, true); document.removeEventListener('keydown', onDown, true); };
  }, []);

  // Any element with data-cta opens the booking panel.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cta]');
      if (!t) return;
      e.preventDefault();
      open({ source: t.dataset.cta, service: t.dataset.service });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [open]);

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <SidePanel opts={panel} onClose={() => setPanel(null)} />
    </Ctx.Provider>
  );
}
