import React, { useEffect, useRef, useState } from 'react';

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '', company: '' }); // company = honeypot
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const liveRef = useRef(null);

  useEffect(() => {
    if (success) {
      liveRef.current?.focus();
    }
  }, [success]);

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = 'Please enter your name.';
    if (!values.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email.';
    if (values.message.trim().length < 10) e.message = 'Please add a bit more detail.';
    if (values.company) e.spam = 'Spam detected';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      // fake send
      await new Promise((r) => setTimeout(r, 600));
      setSuccess('Thanks! Your message has been prepared.');
      setValues({ name: '', email: '', message: '', company: '' });
      setTimeout(() => setSubmitting(false), 2000);
    } catch (err) {
      setSubmitting(false);
      setSuccess('Something went wrong. Please use the mail link below.');
    }
  };

  const mailto = () => {
    const subject = encodeURIComponent('Portfolio contact');
    const body = encodeURIComponent(`Hi, I'm ${values.name}.\n\n${values.message}\n\nEmail: ${values.email}`);
    return `mailto:hello@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white">Contact</h2>
        <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5 rounded-xl glass p-6">
          <div className="sr-only">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" autoComplete="off" value={values.company} onChange={(e) => setValues({ ...values, company: e.target.value })} className="hidden" tabIndex={-1} aria-hidden="true" />
          </div>
          <div>
            <label htmlFor="name" className="block text-sm text-slate-200">Name</label>
            <input
              id="name"
              type="text"
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-400/40"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              required
            />
            {errors.name && <p id="name-error" className="mt-1 text-sm text-red-400">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm text-slate-200">Email</label>
            <input
              id="email"
              type="email"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-400/40"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              required
            />
            {errors.email && <p id="email-error" className="mt-1 text-sm text-red-400">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="message" className="block text-sm text-slate-200">Message</label>
            <textarea
              id="message"
              rows={5}
              value={values.message}
              onChange={(e) => setValues({ ...values, message: e.target.value })}
              className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-400/40"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
              required
            />
            {errors.message && <p id="message-error" className="mt-1 text-sm text-red-400">{errors.message}</p>}
          </div>
          <div className="flex items-center gap-4">
            <button type="submit" className="glint-btn inline-flex items-center justify-center rounded-md border border-white/10 bg-white/10 px-5 py-3 text-cyan-200 hover:bg-white/15 disabled:opacity-50" disabled={submitting}>
              {submitting ? 'Sending…' : 'Send message'}
            </button>
            <a href={mailto()} className="text-sm text-slate-300 hover:text-cyan-200">or email directly</a>
          </div>
          <div
            role="status"
            aria-live="polite"
            tabIndex={-1}
            ref={liveRef}
            className="text-sm text-cyan-200"
          >
            {success}
          </div>
        </form>
      </div>
    </section>
  );
}
