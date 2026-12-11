'use client';
import { useEffect, useMemo, useState } from 'react';
import { Icon } from './Icons';
import { img } from '@/lib/data';

export type Slot = { date: Date | null; time: string | null };
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Business hours are set in Dallas time and shown in the visitor's own time zone.
function dallas(y: number, m: number, d: number, h: number, min: number) {
  const guess = Date.UTC(y, m, d, h, min);
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
  }).formatToParts(new Date(guess));
  const g = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const shown = Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute'));
  return new Date(guess + (guess - shown));
}

const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export default function Calendar({ value, onChange, compact }: { value: Slot; onChange: (s: Slot) => void; compact?: boolean }) {
  const [now, setNow] = useState<Date | null>(null);
  const [view, setView] = useState<{ y: number; m: number } | null>(null);
  const [tz, setTz] = useState('');

  useEffect(() => {
    const n = new Date();
    setNow(n);
    setView({ y: n.getFullYear(), m: n.getMonth() });
    try {
      const name = Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' ');
      const t = n.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      setTz(`${name} (${t})`);
    } catch { setTz('Your local time'); }
  }, []);

  const days = useMemo(() => {
    if (!view) return [];
    const first = new Date(view.y, view.m, 1);
    const count = new Date(view.y, view.m + 1, 0).getDate();
    return [...Array(first.getDay()).fill(null), ...Array.from({ length: count }, (_, i) => new Date(view.y, view.m, i + 1))];
  }, [view]);

  const isOpen = (d: Date) => {
    if (!now) return false;
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const limit = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 45);
    return d >= tomorrow && d <= limit && d.getDay() !== 0 && d.getDay() !== 6;
  };

  const slots = useMemo(() => {
    if (!value.date) return [];
    const d = value.date; const out: string[] = [];
    for (let h = 9; h < 17; h++) for (const mm of [0, 30]) {
      if (h === 12) continue;
      out.push(dallas(d.getFullYear(), d.getMonth(), d.getDate(), h, mm).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }));
    }
    return out;
  }, [value.date]);

  if (!view || !now) return <div className="cal cal--loading" aria-busy="true" />;
  const label = new Date(view.y, view.m, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const atStart = view.y === now.getFullYear() && view.m === now.getMonth();
  const shift = (k: number) => setView((v) => { const d = new Date(v!.y, v!.m + k, 1); return { y: d.getFullYear(), m: d.getMonth() }; });

  return (
    <div className={'cal' + (compact ? ' cal--compact' : '')}>
      <div className="cal__host">
        <img src={img('av-contact.webp')} alt="" width={56} height={56} />
        <p className="cal__org">Agency Partner Interactive</p>
        <p className="cal__title">Book a Consultation Call</p>
        <p className="cal__meta"><Icon name="clock" size={17} /> 30 min</p>
        <p className="cal__meta"><Icon name="phone" size={17} /> Phone or video call</p>
      </div>
      <p className="cal__h">Select a Date &amp; Time</p>
      <div className="cal__nav">
        <button type="button" onClick={() => shift(-1)} disabled={atStart} aria-label="Previous month"><Icon name="left" size={18} /></button>
        <span aria-live="polite">{label}</span>
        <button type="button" onClick={() => shift(1)} aria-label="Next month" className="is-next"><Icon name="right" size={18} /></button>
      </div>
      <div className="cal__grid" role="grid" aria-label={label}>
        {DOW.map((d) => <span key={d} className="cal__dow">{d}</span>)}
        {days.map((d, i) => {
          if (!d) return <span key={'e' + i} />;
          const open = isOpen(d);
          const sel = value.date && sameDay(d, value.date);
          return (
            <button
              key={d.toISOString()} type="button" disabled={!open}
              className={'cal__day' + (open ? ' is-open' : '') + (sel ? ' is-sel' : '') + (sameDay(d, now) ? ' is-today' : '')}
              onClick={() => onChange({ date: d, time: null })}
              aria-pressed={!!sel} aria-label={d.toDateString() + (open ? ', available' : ', unavailable')}
            >{d.getDate()}</button>
          );
        })}
      </div>
      <div className={'cal__slots' + (value.date ? ' is-shown' : '')}>
        <div>
          {value.date && <p className="cal__day-label">{value.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>}
          <div className="cal__times">
            {slots.map((t) => (
              <button key={t} type="button" className={'cal__time' + (value.time === t ? ' is-sel' : '')} onClick={() => onChange({ ...value, time: t })} aria-pressed={value.time === t}>{t}</button>
            ))}
          </div>
        </div>
      </div>
      <p className="cal__tzh">Time zone</p>
      <p className="cal__tz"><Icon name="tz" size={16} /> {tz}</p>
    </div>
  );
}
