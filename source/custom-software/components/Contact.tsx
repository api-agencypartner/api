'use client';
import { useState } from 'react';
import Calendar, { Slot } from './Calendar';
import ProjectForm, { emptyForm, FormData, validate } from './ProjectForm';
import { CONTACT, FAQS, img } from '@/lib/data';
import { Eyebrow, Icon } from './Icons';
import Tiles from './Tiles';

export function Contact() {
  const [slot, setSlot] = useState<Slot>({ date: null, time: null });
  const [form, setForm] = useState<FormData>(emptyForm());
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validate(form); setErrors(er);
    if (!Object.keys(er).length) setSent(true);
  };
  return (
    <section className="contact" id="contact">
      <Tiles theme="light" className="tiles--bottom" />
      <div className="wrap contact__grid">
        <div className="contact__cal" data-reveal><Calendar value={slot} onChange={setSlot} /></div>
        <form className="contact__form" onSubmit={submit} noValidate data-reveal>
          {sent ? (
            <div className="contact__done">
              <span className="panel__tick"><Icon name="check" size={34} stroke={2.5} /></span>
              <h2 className="h2 h2--dark">Thanks, {form.name.split(' ')[0]}. We’re on it.</h2>
              <p>{slot.date && slot.time ? `We’ll call you on ${slot.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at ${slot.time}.` : 'A strategist will reply within one business day.'} Watch {form.email} for a confirmation.</p>
              <p className="panel__demo">Preview only: this form does not send anything yet.</p>
            </div>
          ) : (
            <>
              <Eyebrow>Contact</Eyebrow>
              <h2 className="h2 h2--dark">Tell us more about your product and <span className="accent">business goals.</span></h2>
              {slot.date && <p className="contact__slot"><Icon name="calendar" size={16} /> {slot.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}{slot.time ? ` at ${slot.time}` : ' · pick a time on the left'}</p>}
              <ProjectForm value={form} onChange={setForm} errors={errors} />
              <div className="contact__submit">
                <button className="btn btn--blue btn--lg" type="submit">Send my product brief</button>
                <p>Prefer to talk now? <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p>
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

export function FAQ() {
  const [o, setO] = useState(0);
  return (
    <section className="faq" id="faq">
      <div className="faq__img"><img src={img('office.webp')} alt="Agency Partner Interactive studio reception" loading="lazy" /></div>
      <div className="faq__body">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="faq__h">Frequently asked questions</h2>
        <div className="faq__list">
          {FAQS.map((f, i) => (
            <div className={'faq__i' + (o === i ? ' is-on' : '')} key={f.q}>
              <h3><button aria-expanded={o === i} aria-controls={'faq-' + i} id={'faq-b-' + i} onClick={() => setO(o === i ? -1 : i)}>{f.q}<span className="faq__pm" aria-hidden><Icon name="plus" size={20} /></span></button></h3>
              <div className="faq__a" id={'faq-' + i} role="region" aria-labelledby={'faq-b-' + i}><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
        <p className="faq__more">Still have a question? <button className="link link--dark" data-cta="faq">Ask us on a free call <span className="link__arrow"><Icon name="arrow" size={14} /></span></button></p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__top">
          <h2 className="ftr__h" data-reveal>Turn your roadmap into software that <span className="accent">ships</span> and scales.</h2>
          <div className="ftr__cta" data-reveal>
            <div className="ftr__contacts">
              <a href={CONTACT.phoneHref}><span className="hdr__phone"><Icon name="phone" size={18} /></span><span><small>Give us a call</small>{CONTACT.phone}</span></a>
              <a href={'mailto:' + CONTACT.email}><span className="hdr__phone"><Icon name="mail" size={18} /></span><span><small>Email us at</small>{CONTACT.email}</span></a>
            </div>
            <p className="ftr__or"><span>or</span></p>
            <button className="btn btn--blue btn--block" data-cta="footer">Book a free consultation call</button>
            <p className="ftr__note">30 minutes with a senior strategist. No sales script, no obligation.</p>
          </div>
        </div>
        <div className="ftr__mid">
          <img src={img('logo.png')} alt="Agency Partner Interactive" width={250} height={50} />
          <div className="ftr__social">
            <span>Follow us on:</span>
            {[
              ['Behance', CONTACT.behance, 'M8.2 11.3c.8-.4 1.3-1.1 1.3-2.1C9.5 7.1 8 6.5 6.3 6.5H2v11h4.4c1.8 0 3.6-.9 3.6-3 0-1.3-.6-2.4-1.8-3.2zM4.2 8.3h1.9c.7 0 1.3.2 1.3 1s-.5 1.1-1.2 1.1h-2zm2.1 7.3H4.2v-3.1h2.2c.9 0 1.5.4 1.5 1.5 0 1.2-.8 1.6-1.6 1.6zm11.4-6.5c-2.6 0-4.3 1.9-4.3 4.3 0 2.5 1.6 4.3 4.3 4.3 2 0 3.3-.9 3.9-2.8h-2c-.2.7-1.1 1-1.8 1-1.3 0-2-.8-2-2h6c.1-2.6-1.3-4.8-4.1-4.8zm-1.9 3.4c.1-1.1.8-1.7 1.8-1.7 1.1 0 1.6.6 1.7 1.7zM15.4 7h4.7v1.2h-4.7z'],
              ['LinkedIn', 'https://www.linkedin.com/company/agency-partner-interactive/', 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z'],
              ['Clutch', CONTACT.clutch, 'M16.6 16.5a6 6 0 1 1 0-9l2-2a8.9 8.9 0 1 0 0 13zM12.3 12a2.4 2.4 0 1 0 4.8 0 2.4 2.4 0 0 0-4.8 0z'],
              ['Instagram', 'https://www.instagram.com/agencypartnerinteractive/', 'M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1C3.8 5.2 5.1 3.9 7.9 3.8 9 3.7 9.3 3.6 12 3.6z'],
              ['Facebook', 'https://www.facebook.com/agencypartnerinteractive/', 'M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z'],
            ].map(([n, h, d]) => (
              <a key={n} href={h} aria-label={n} className="round round--ghost"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden><path d={d} fill="currentColor" /></svg></a>
            ))}
          </div>
        </div>
        <div className="ftr__bot">
          <p>Copyright © 2010 – 2026 Agency Partner Interactive LLC. <span className="dmca"><b>DMCA</b>Protected</span></p>
          <p><a href="https://agencypartner.com/privacy-policy/">Privacy Policy</a><a href="https://agencypartner.com/terms-and-conditions/">Terms &amp; Conditions</a></p>
        </div>
      </div>
      <div className="mbar">
        <a href="#top" className="mbar__logo" aria-label="Agency Partner Interactive, back to top"><img src={img('logo-mark.png')} alt="" width={30} height={22} /></a>
        <a href={CONTACT.phoneHref} className="mbar__call" aria-label={'Call ' + CONTACT.phone}><Icon name="phone" size={20} /></a>
        <button className="btn btn--blue" data-cta="mobile-bar">Book a free consultation</button>
      </div>
    </footer>
  );
}
