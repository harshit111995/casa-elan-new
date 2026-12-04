'use client';
import { useState } from 'react';
import { SUPABASE_URL, SUPABASE_ANON_KEY, ENQUIRIES_READY, CONTACT } from '@/lib/config';

const TYPES = ['Residential', 'Interiors', 'Commercial', 'Landscape', 'Other'];
const BUDGETS = ['Under ₹5 lakh', '₹5–15 lakh', '₹15–40 lakh', '₹40 lakh +', 'Not sure yet'];
const EMPTY = { name: '', email: '', phone: '', project_type: '', location: '', budget: '', message: '', website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Enquiry form → Supabase table `enquiries` (insert-only, see supabase/schema.sql). */
export default function EnquiryForm() {
  const [v, setV] = useState(EMPTY);
  const [err, setErr] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | offline

  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }); };

  const validate = () => {
    const e = {};
    if (v.name.trim().length < 2) e.name = 'Please add your name.';
    if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please add a valid email.';
    if (v.phone && !/^[+\d][\d\s()-]{6,18}$/.test(v.phone.trim())) e.phone = 'That number doesn’t look right.';
    if (v.message.trim().length < 10) e.message = 'Tell us a little about the project (10+ characters).';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (status === 'sending') return;
    const e = validate(); setErr(e);
    if (Object.keys(e).length) { document.getElementById(`f-${Object.keys(e)[0]}`)?.focus(); return; }
    if (v.website) { setStatus('sent'); return; } // honeypot: bots fill hidden fields
    if (!ENQUIRIES_READY) { setStatus('offline'); return; }
    setStatus('sending');
    const row = {
      name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim() || null,
      project_type: v.project_type || null, location: v.location.trim() || null, budget: v.budget || null,
      message: v.message.trim(), page: typeof location !== 'undefined' ? location.href.slice(0, 300) : null,
    };
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/enquiries`, {
        method: 'POST',
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(row),
      });
      if (!r.ok) throw new Error(String(r.status));
      setStatus('sent'); setV(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="eform sent" role="status">
        <span className="kicker">Thank you</span>
        <h3>Your enquiry is in.</h3>
        <p className="mute">Dimple will get back to you soon at the email you shared.</p>
        <button type="button" className="btn-line" onClick={() => setStatus('idle')}>Send another enquiry</button>
      </div>
    );
  }

  const F = ({ k, label, req, children }) => (
    <label className={`fld${err[k] ? ' bad' : ''}`} htmlFor={`f-${k}`}>
      <span>{label}{req && <i aria-hidden="true"> *</i>}</span>
      {children}
      {err[k] && <em id={`e-${k}`}>{err[k]}</em>}
    </label>
  );
  const a = (k) => ({ id: `f-${k}`, name: k, value: v[k], onChange: set(k), 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `e-${k}` : undefined });

  return (
    <form className="eform" id="enquire" onSubmit={submit} noValidate>
      <span className="kicker">Start a project</span>
      <h3>Send an enquiry</h3>
      <div className="frow">
        {F({ k: 'name', label: 'Name', req: true, children: <input {...a('name')} autoComplete="name" maxLength={120} /> })}
        {F({ k: 'email', label: 'Email', req: true, children: <input {...a('email')} type="email" autoComplete="email" maxLength={160} /> })}
      </div>
      <div className="frow">
        {F({ k: 'phone', label: 'Phone', children: <input {...a('phone')} type="tel" autoComplete="tel" maxLength={20} placeholder="+91" /> })}
        {F({ k: 'location', label: 'Project location', children: <input {...a('location')} maxLength={120} placeholder="City / area" /> })}
      </div>
      <div className="frow">
        {F({ k: 'project_type', label: 'Project type', children: (
          <select {...a('project_type')}><option value="">Choose one</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>) })}
        {F({ k: 'budget', label: 'Approximate budget', children: (
          <select {...a('budget')}><option value="">Choose one</option>{BUDGETS.map((t) => <option key={t}>{t}</option>)}</select>) })}
      </div>
      {F({ k: 'message', label: 'About the project', req: true, children: <textarea {...a('message')} rows={5} maxLength={4000} placeholder="Space, size, what you have in mind, timeline…" /> })}
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={v.website} onChange={set('website')} />
      <div className="fend">
        <button type="submit" className="btn-gold" data-mag disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
        <small className="mute">* required</small>
      </div>
      {status === 'error' && <p className="fmsg" role="alert">Something went wrong sending that. Please try again, or email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>}
      {status === 'offline' && <p className="fmsg" role="alert">Online enquiries aren’t switched on yet. Please email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call {CONTACT.phone}.</p>}
    </form>
  );
}
