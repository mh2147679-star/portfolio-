const socials = [
  { label: 'GitHub',   href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://linkedin.com/' },
  { label: 'Twitter',  href: 'https://twitter.com/' },
];

const navLinks = [
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-10 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-purple to-brand-indigo rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg shadow-brand-purple/30">
                M
              </div>
              <span className="font-black text-xl text-white">Mohammed<span className="text-brand-purple">.</span></span>
            </div>
            <p className="text-stone-500 text-sm max-w-xs leading-relaxed">
              Software developer building modern web experiences. Available for freelance & full-time roles.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-600 font-bold mb-4">Navigation</p>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-stone-400 hover:text-white text-sm font-semibold transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-600 font-bold mb-4">Connect</p>
            <div className="flex flex-col gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-400 hover:text-white text-sm font-semibold transition-colors duration-200"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-white/5">
          <p className="text-stone-600 text-xs">
            © 2026 Mohammed. Built with React &amp; Tailwind v4.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-stone-500 font-semibold">All systems go</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
