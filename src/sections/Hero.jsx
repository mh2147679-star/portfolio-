import { useEffect, useState } from 'react';
import profileImg from '../assets/profile.jpg';

const roles = ['Software Developer', 'React Specialist', 'UI/UX Enthusiast', 'Full‑Stack Builder'];

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.88 10.95.58.1.79-.25.79-.56v-2.03c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.07.78 2.15v3.19c0 .31.21.67.8.56A10.51 10.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z"/>
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=mhuss345345@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m2 7 10 7 10-7"/>
      </svg>
    ),
  },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Ambient glows */}
      <div className="glow-blob w-[600px] h-[600px] bg-brand-purple top-[-100px] left-[-200px]" />
      <div className="glow-blob w-[400px] h-[400px] bg-brand-indigo bottom-[0px] right-[-100px]" style={{ animationDelay: '8s' }} />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-4">
        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* ── LEFT: Text ── */}
          <div className="flex-1 text-left max-w-xl">
            {/* Mobile: badge + small photo side by side */}
            <div className="flex items-center justify-between mb-6 lg:block">
              <div className="animate-fade-in-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-bold uppercase tracking-widest lg:mb-8">
                <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
                Available for work
              </div>

              {/* Small profile photo — mobile only top-right */}
              <div className="lg:hidden relative w-16 h-16 rounded-full border-2 border-brand-purple/50 overflow-hidden bg-stone-900 shadow-lg shadow-brand-purple/20 shrink-0">
                <img
                  src={profileImg}
                  alt="Mohammed"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/64?text=M'; }}
                />
              </div>
            </div>

            {/* Headline */}
            <h1 className="animate-fade-in-up delay-100 text-4xl md:text-5xl xl:text-6xl font-black leading-tight tracking-tight mb-4">
              Hi, I'm{' '}
              <span className="gradient-text">Mohammed</span>
            </h1>

            {/* Typewriter role */}
            <h2 className="animate-fade-in-up delay-200 text-xl md:text-2xl font-bold text-stone-300 mb-6 min-h-[2rem]">
              <span className="typewriter">{displayed}</span>
            </h2>

            {/* Bio */}
            <p className="animate-fade-in-up delay-300 text-stone-400 text-base max-w-lg mb-10 leading-relaxed">
              I craft high-performance web experiences with{' '}
              <span className="text-white font-semibold">React</span> and{' '}
              <span className="text-white font-semibold">modern tooling</span>. 
              Focused on clean architecture, smooth UX, and scalable full-stack solutions.
            </p>

            {/* CTAs */}
            <div className="animate-fade-in-up delay-400 flex flex-wrap gap-4 mb-12">
              <a
                href="#projects"
                className="px-7 py-3.5 bg-gradient-to-r from-brand-purple to-brand-indigo text-white font-bold rounded-full shadow-lg shadow-brand-purple/30 hover:scale-105 hover:shadow-brand-purple/50 active:scale-95 transition-all duration-300"
              >
                View My Work ↓
              </a>
              <a
                href="#contact"
                className="px-7 py-3.5 border border-white/15 text-white font-bold rounded-full backdrop-blur-sm hover:border-brand-purple/50 hover:bg-brand-purple/5 active:scale-95 transition-all duration-300"
              >
                Let's Talk
              </a>
            </div>

            {/* Stats */}
            <div className="animate-fade-in-up delay-500 flex gap-10 pt-8 border-t border-white/5">
              {[
                { value: '2+', label: 'Years Exp.' },
                { value: '15+', label: 'Projects' },
                { value: '100%', label: 'Dedication' },
              ].map((stat) => (
                <div key={stat.label} className="group">
                  <p className="text-2xl font-black text-white group-hover:text-brand-purple transition-colors duration-300">
                    {stat.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="animate-fade-in-up delay-600 flex gap-3 mt-8">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-stone-400 hover:text-white hover:border-brand-purple/40 hover:bg-brand-purple/10 transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Image ── */}
          <div className="animate-fade-in-up delay-200 flex-shrink-0 flex justify-center relative">
            {/* Rotating ring */}
            <div className="absolute inset-0 m-auto w-48 h-48 md:w-64 md:h-64 rounded-full border border-dashed border-brand-purple/20 animate-spin" style={{ animationDuration: '30s' }} />

            <div className="relative w-44 h-44 md:w-56 md:h-56 lg:w-72 lg:h-72">
              {/* Glow */}
              <div className="absolute inset-0 bg-brand-purple/20 blur-[80px] rounded-full scale-110" />

              {/* Photo */}
              <div className="relative w-full h-full rounded-full border-2 border-brand-purple/40 overflow-hidden bg-stone-900 shadow-2xl shadow-brand-purple/10">
                <img
                  src={profileImg}
                  alt="Mohammed"
                  className="w-full h-full object-cover grayscale brightness-105 hover:grayscale-0 transition-all duration-700"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400?text=Profile'; }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080810]/60 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating badge — React */}
              <div className="absolute -top-4 -right-4 px-4 py-2 bg-[#0f0f1a] border border-white/10 rounded-2xl shadow-xl flex items-center gap-2 backdrop-blur-xl">
                <span className="text-xl">⚛️</span>
                <span className="text-xs font-bold text-white">React Dev</span>
              </div>

              {/* Floating badge — Available */}
              <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-[#0f0f1a] border border-green-500/20 rounded-2xl shadow-xl flex items-center gap-2 backdrop-blur-xl">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-bold text-green-400">Open to work</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 hover:opacity-70 transition-opacity">
        <span className="text-[10px] uppercase tracking-[0.3em] text-stone-500">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-brand-purple to-transparent" />
      </div>
    </section>
  );
}
