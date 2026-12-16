'use client';

import { useState } from 'react';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Enter your full name.';
  if (!emailPattern.test(values.email.trim())) errors.email = 'Enter a valid email address, like name@example.com.';
  if (values.phone.trim() && !/^[0-9+()\-\s]{7,20}$/.test(values.phone.trim()))
    errors.phone = 'Use digits, spaces, + or - only (7 to 20 characters).';
  if (values.message.trim().length < 10) errors.message = 'Write at least 10 characters so we understand your plans.';
  return errors;
}

export default function ContactForm({ defaultSubject = '' }) {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    subject: defaultSubject,
    message: '',
    website: '', // honeypot, real visitors never fill this in
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverError, setServerError] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus('success');
        setValues({ name: '', email: '', phone: '', subject: '', message: '', website: '' });
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerError(data.error || 'Something went wrong. Please try again.');
      setStatus('error');
    } catch {
      setServerError('We could not reach the server. Check your connection and try again.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="form-status form-status-success" role="status">
        <h3>Message sent</h3>
        <p>Thank you. We will reply to your email within one working day.</p>
        <button type="button" className="btn btn-dark" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Full name</label>
        <input id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={onChange}
          aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} maxLength={100} />
        {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange}
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} maxLength={150} />
          {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone (optional)</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={onChange}
            aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} maxLength={30} />
          {errors.phone && <p className="field-error" id="phone-error">{errors.phone}</p>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="subject">What are you planning? (optional)</label>
        <input id="subject" name="subject" type="text" value={values.subject} onChange={onChange}
          placeholder="Wedding, conference, youth workshop…" maxLength={150} />
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={6} value={values.message} onChange={onChange}
          aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} maxLength={3000} />
        {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
      </div>

      {status === 'error' && (
        <div className="form-status form-status-error" role="alert">
          <p>{serverError}</p>
        </div>
      )}

      <button type="submit" className="btn btn-dark" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
