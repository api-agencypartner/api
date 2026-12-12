'use client';
import { useEffect, useRef, useState } from 'react';
import Calendar, { Slot } from './Calendar';
import ProjectForm, { emptyForm, FormData, validate } from './ProjectForm';
import { Eyebrow, Icon } from './Icons';
import { CONTACT } from '@/lib/data';

type Opts = { email?: string; service?: string; source?: string } | null;

export default function SidePanel({ opts, onClose }: { opts: Opts; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [slot, setSlot] = useState<Slot>({ date: null, time: null });
  const [form, setForm] = useState<FormData>(emptyForm());
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [nudge, setNudge] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const open = !!opts;

  useEffect(() => {
    if (!opts) return;
    setStep(1); setErrors({}); setNudge(false);
    setForm((f) => ({ ...f, email: opts.email || f.email, service: opts.service || f.service }));
    const t = setTimeout(() => panelRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); };
  }, [opts, onClose]);

  useEffect(() => { bodyRef.current?.scrollTo({ top: 0 }); }, [step]);

  const next = () => {
    if (!slot.date || !slot.time) { setNudge(true); return; }
    setStep(2);
  };
  const submit = () => {
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStep(3);
  };

  const when = slot.date && slot.time ? `${slot.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at ${slot.time}` : '';

  return (
    <div className={'panel' + (open ? ' is-open' : '')} aria-hidden={!open}>
      <div className="panel__scrim" onClick={onClose} />
      <div className="panel__sheet" role="dialog" aria-modal="true" aria-label="Book a consultation call" tabIndex={-1} ref={panelRef}>
        <div className="panel__progress" aria-hidden><span style={{ width: step === 1 ? '50%' : '100%' }} /></div>
        <div className="panel__body" ref={bodyRef} data-lenis-prevent>
          {step === 1 && (
            <div className="panel__step" key="s1">
              <Calendar value={slot} onChange={(s) => { setSlot(s); setNudge(false); }} compact />
              {nudge && <p className="panel__nudge" role="alert">Pick a day and a time to continue.</p>}
            </div>
          )}
          {step === 2 && (
            <div className="panel__step" key="s2">
              <Eyebrow>Contact</Eyebrow>
              <h2 className="panel__h">Tell us more about your product and <em>business goals.</em></h2>
              {when && <button type="button" className="panel__when" onClick={() => setStep(1)}><Icon name="calendar" size={16} /> {when}<span>Change</span></button>}
              <ProjectForm value={form} onChange={setForm} errors={errors} withService />
            </div>
          )}
          {step === 3 && (
            <div className="panel__step panel__done" key="s3">
              <span className="panel__tick"><Icon name="check" size={34} stroke={2.5} /></span>
              <h2 className="panel__h">You’re booked{form.name ? `, ${form.name.split(' ')[0]}` : ''}.</h2>
              <p>We’ll call you on <strong>{when}</strong>. A calendar invite and a short prep note are on their way to <strong>{form.email}</strong>.</p>
              <ul className="panel__next">
                <li><Icon name="check" size={16} /> A senior strategist reviews your notes before the call</li>
                <li><Icon name="check" size={16} /> You leave the call with next steps and a rough timeline</li>
                <li><Icon name="check" size={16} /> Need it sooner? Call {CONTACT.phone}</li>
              </ul>
              <p className="panel__demo">Preview only: this form does not send anything yet.</p>
            </div>
          )}
        </div>
        <div className="panel__foot">
          <button type="button" className="panel__close" onClick={onClose}>Close</button>
          {step < 3 ? (
            <div className="panel__actions">
              {step === 2 && <button type="button" className="panel__back" onClick={() => setStep(1)}><Icon name="arrowL" size={16} /> Back</button>}
              <span className="panel__count">Step {step} of 2</span>
              <button type="button" className="btn btn--blue" onClick={step === 1 ? next : submit}>{step === 1 ? 'Next' : 'Book my call'}</button>
            </div>
          ) : (
            <button type="button" className="btn btn--blue" onClick={onClose}>Done</button>
          )}
        </div>
      </div>
    </div>
  );
}
