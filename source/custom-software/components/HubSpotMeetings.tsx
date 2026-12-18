'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { CONTACT } from '@/lib/data';

// HubSpot "Project discovery" scheduling page. Every booking made through this embed
// (date, time and the form inside it) is created in HubSpot by HubSpot itself.
export const MEETINGS_URL = 'https://meetings.hubspot.com/zohaibkhan/project-discovery';
const SCRIPT_SRC = 'https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js';

type HS = { meetings?: { create?: (selector: string) => void } };

// Load HubSpot's embed script once per page, however many embeds mount.
let loader: Promise<void> | null = null;
function loadScript() {
  if (loader) return loader;
  loader = new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => { loader = null; reject(new Error('HubSpot meetings script failed to load')); };
    document.body.appendChild(s);
  });
  return loader;
}

export default function HubSpotMeetings({ email, className = '' }: { email?: string; className?: string }) {
  const id = 'hs-meet-' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const src = MEETINGS_URL + '?embed=true' + (email ? '&email=' + encodeURIComponent(email) : '');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const hasFrame = () => el.querySelector('iframe');

    // Show the embed as soon as HubSpot's iframe has loaded.
    const watch = (f: HTMLIFrameElement) => {
      f.title = 'Book a consultation call';
      f.addEventListener('load', () => { done = true; setState('ready'); }, { once: true });
    };
    const mo = new MutationObserver(() => { const f = hasFrame(); if (f) { mo.disconnect(); watch(f); } });
    mo.observe(el, { childList: true, subtree: true });

    // If HubSpot's script can't attach (blocked or changed), add the iframe ourselves.
    const fallback = () => {
      if (hasFrame()) return;
      const f = document.createElement('iframe');
      f.src = src;
      f.style.cssText = 'width:100%;min-height:640px;border:0;';
      el.appendChild(f);
    };

    loadScript()
      .then(() => {
        if (hasFrame()) return; // the script picked this container up on load
        const hs = (window as unknown as { hbspt?: HS }).hbspt;
        if (hs?.meetings?.create) hs.meetings.create('#' + id);
        window.setTimeout(fallback, 1500);
      })
      .catch(fallback);

    const t = window.setTimeout(() => { if (!done) setState((s) => (s === 'loading' ? 'error' : s)); }, 15000);
    return () => { mo.disconnect(); clearTimeout(t); };
  }, [id, src]);

  return (
    <div className={'hsm ' + className + ' is-' + state}>
      {state === 'loading' && (
        <div className="hsm__sk" aria-hidden>
          <i className="hsm__sk-av" /><i style={{ width: '42%' }} /><i style={{ width: '70%', height: 22 }} />
          <div className="hsm__sk-cal">{Array.from({ length: 35 }, (_, i) => <b key={i} />)}</div>
        </div>
      )}
      {state === 'error' && (
        <p className="hsm__err">
          The calendar is taking a while to load. <a href={MEETINGS_URL} target="_blank" rel="noopener noreferrer">Open the booking page</a> or call <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
        </p>
      )}
      <div id={id} ref={ref} className="meetings-iframe-container hsm__frame" data-src={src} />
    </div>
  );
}
