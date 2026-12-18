'use client';
import { useEffect, useRef } from 'react';
import HubSpotMeetings from './HubSpotMeetings';
import { Icon } from './Icons';

type Opts = { email?: string; service?: string; source?: string } | null;

// Booking drawer. The calendar, time slots and details form all live inside HubSpot's
// meetings embed, so every booking goes straight into HubSpot.
export default function SidePanel({ opts, onClose }: { opts: Opts; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const open = !!opts;

  useEffect(() => {
    if (!opts) return;
    const t = setTimeout(() => panelRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); };
  }, [opts, onClose]);

  return (
    <div className={'panel' + (open ? ' is-open' : '')} aria-hidden={!open}>
      <div className="panel__scrim" onClick={onClose} />
      <div className="panel__sheet" role="dialog" aria-modal="true" aria-label="Book a consultation call" tabIndex={-1} ref={panelRef}>
        <div className="panel__body" data-lenis-prevent>
          <div className="panel__intro">
            <h2 className="panel__h">Book your free <em>consultation call.</em></h2>
            <p>30 minutes with a senior strategist. Pick a time, add a few details, and the invite lands in your inbox.</p>
          </div>
          {/* Mounted only while open, so HubSpot sizes the embed against a visible container. */}
          {open && <HubSpotMeetings email={opts?.email} className="hsm--panel" />}
        </div>
        <div className="panel__foot">
          <button type="button" className="panel__close" onClick={onClose}>Close</button>
          <p className="panel__secure"><Icon name="check" size={16} /> Instant calendar invite</p>
        </div>
      </div>
    </div>
  );
}
