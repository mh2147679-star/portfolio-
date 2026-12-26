import { useState } from 'react';
import API from '../api';

const contactInfo = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m2 7 10 7 10-7"/>
      </svg>
    ),
    label: 'Email',
    value: 'mhuss345345@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=mhuss345345@gmail.com',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z"/>
      </svg>
    ),
    label: 'LinkedIn',
    value: 'linkedin.com/in/mohammed',
    href: 'https://linkedin.com/',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.88 10.95.58.1.79-.25.79-.56v-2.03c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.07.78 2.15v3.19c0 .31.21.67.8.56A10.51 10.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
      </svg>
    ),
    label: 'GitHub',
    value: 'github.com/mohammed',
    href: 'https://github.com/',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        // Extract the first field error if available
        const fieldErrors = data.details?.fieldErrors;
        const firstFieldError = fieldErrors
          ? Object.values(fieldErrors).flat()[0]
          : null;
        throw new Error(firstFieldError || data.error || 'Failed to send message');
      }

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error('Contact form error:', err);
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="glow-blob w-[600px] h-[600px] bg-brand-purple bottom-[-200px] right-[-200px] opacity-10" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-purple" />
            Get In Touch
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-stone-400 mt-4 max-w-xl text-sm">
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* ── Left: Info ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shimmer-border flex items-center gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-transparent hover:bg-white/[0.06] transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-purple/15 border border-brand-purple/20 flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all duration-300 shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-0.5">{item.label}</p>
                  <p className="text-sm text-white font-semibold">{item.value}</p>
                </div>
              </a>
            ))}

            {/* Availability card */}
            <div className="p-5 rounded-2xl bg-green-500/5 border border-green-500/15 mt-2">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-bold">Available for projects</span>
              </div>
              <p className="text-stone-400 text-xs leading-relaxed">
                Currently open to freelance work, remote roles, and interesting collaborations.
              </p>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 p-8 rounded-3xl bg-white/[0.03] border border-white/5 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-stone-600 text-sm focus:outline-none focus:border-brand-purple/50 focus:bg-white/[0.07] transition-all duration-300"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Email</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-stone-600 text-sm focus:outline-none focus:border-brand-purple/50 focus:bg-white/[0.07] transition-all duration-300"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Subject</label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="Project inquiry / Collaboration"
                className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-stone-600 text-sm focus:outline-none focus:border-brand-purple/50 focus:bg-white/[0.07] transition-all duration-300"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-stone-600 text-sm resize-none focus:outline-none focus:border-brand-purple/50 focus:bg-white/[0.07] transition-all duration-300"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-4 bg-gradient-to-r from-brand-purple to-brand-indigo text-white font-bold rounded-xl shadow-lg shadow-brand-purple/25 hover:scale-[1.02] hover:shadow-brand-purple/40 active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
            >
              {status === 'sending' ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Sending...
                </span>
              ) : status === 'success' ? (
                <span className="flex items-center justify-center gap-2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                  Message Sent!
                </span>
              ) : (
                'Send Message →'
              )}
            </button>

            {status === 'success' && (
              <p className="text-green-400 text-sm text-center font-semibold">
                Thanks! I'll get back to you soon. 🚀
              </p>
            )}
            {status === 'error' && (
              <p className="text-red-400 text-sm text-center font-semibold">
                {errorMsg}
              </p>
            )}
          </form>

        </div>
      </div>
    </section>
  );
}
