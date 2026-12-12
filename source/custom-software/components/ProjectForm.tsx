'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from './Icons';
import { BUDGETS, COMMS, SERVICES_SELECT } from '@/lib/data';

export type FormData = { name: string; company: string; phone: string; email: string; service: string; comm: string; budget: string; message: string; agree: boolean };
export const emptyForm = (o: Partial<FormData> = {}): FormData => ({ name: '', company: '', phone: '', email: '', service: '', comm: '', budget: '', message: '', agree: false, ...o });

export function Select({ label, value, options, onChange, required }: { label: string; value: string; options: string[]; onChange: (v: string) => void; required?: boolean }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', off);
    return () => document.removeEventListener('mousedown', off);
  }, [open]);
  const pick = (v: string) => { onChange(v); setOpen(false); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setHi((h) => Math.min(options.length - 1, h + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(0, h - 1)); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (open) pick(options[hi]); else setOpen(true); }
    else if (e.key === 'Escape') setOpen(false);
  };
  return (
    <div className={'field select' + (open ? ' is-open' : '') + (value ? ' has-value' : '')} ref={ref}>
      <button type="button" className="select__btn" aria-haspopup="listbox" aria-expanded={open} aria-labelledby={id} onClick={() => setOpen((o) => !o)} onKeyDown={onKey}>
        <span id={id} className="field__label">{label}{required && <i>*</i>}</span>
        <span className="select__value">{value}</span>
        <Icon name="down" size={20} className="select__chev" />
      </button>
      <ul className="select__list" role="listbox" aria-labelledby={id}>
        {options.map((o, i) => (
          <li key={o} role="option" aria-selected={o === value} className={(i === hi ? 'is-hi ' : '') + (o === value ? 'is-sel' : '')} onMouseEnter={() => setHi(i)} onMouseDown={(e) => { e.preventDefault(); pick(o); }}>
            {o}{o === value && <Icon name="check" size={16} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Field({ label, required, type = 'text', value, onChange, error, area, autoComplete }: { label: string; required?: boolean; type?: string; value: string; onChange: (v: string) => void; error?: string; area?: boolean; autoComplete?: string }) {
  const id = useId();
  const P = { id, value, required, autoComplete, placeholder: ' ', onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value), 'aria-invalid': !!error };
  return (
    <div className={'field' + (error ? ' has-error' : '') + (area ? ' field--area' : '')}>
      {area ? <textarea rows={3} {...P} /> : <input type={type} {...P} />}
      <label htmlFor={id} className="field__label">{label}{required && <i>*</i>}</label>
      {error && <span className="field__err" role="alert">{error}</span>}
    </div>
  );
}

export function validate(f: FormData) {
  const e: Partial<Record<keyof FormData, string>> = {};
  if (!f.name.trim()) e.name = 'Please add your name';
  if (!/^[+\d][\d\s().-]{6,}$/.test(f.phone.trim())) e.phone = 'Add a phone number we can reach';
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Add a valid work email';
  if (!f.message.trim()) e.message = 'A line or two about the product helps us prepare';
  if (!f.agree) e.agree = 'Please confirm so we can contact you';
  return e;
}

export default function ProjectForm({ value, onChange, errors, withService }: { value: FormData; onChange: (f: FormData) => void; errors: Partial<Record<keyof FormData, string>>; withService?: boolean }) {
  const set = <K extends keyof FormData>(k: K) => (v: FormData[K]) => onChange({ ...value, [k]: v });
  return (
    <div className="pform">
      <Field label="Name" required value={value.name} onChange={set('name')} error={errors.name} autoComplete="name" />
      <Field label="Company name" value={value.company} onChange={set('company')} autoComplete="organization" />
      <Field label="Phone" required type="tel" value={value.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" />
      <Field label="Email" required type="email" value={value.email} onChange={set('email')} error={errors.email} autoComplete="email" />
      {withService && <Select label="What do you need?" value={value.service} options={SERVICES_SELECT} onChange={set('service')} />}
      <Select label="Preferred way of communication" value={value.comm} options={COMMS} onChange={set('comm')} />
      <Select label="Expected budget" value={value.budget} options={BUDGETS} onChange={set('budget')} />
      <Field label="Message" required area value={value.message} onChange={set('message')} error={errors.message} />
      <p className="pform__legal">This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy">Privacy Policy</a> and <a href="https://policies.google.com/terms">Terms of Service</a> apply.</p>
      <label className={'check' + (errors.agree ? ' has-error' : '')}>
        <input type="checkbox" checked={value.agree} onChange={(e) => set('agree')(e.target.checked)} />
        <span className="check__box"><Icon name="check" size={14} stroke={3} /></span>
        <span>I agree that my personal information will be processed and stored by Agency Partner Interactive to respond to this request.</span>
      </label>
    </div>
  );
}
