const socials  = [{label:'GitHub',href:'https://github.com/'},{label:'LinkedIn',href:'https://linkedin.com/'},{label:'Twitter',href:'https://twitter.com/'}];
const navLinks = [{label:'Skills',href:'#skills'},{label:'Projects',href:'#projects'},{label:'Contact',href:'#contact'}];

export default function Footer() {
  return (
    <footer className="relative section-bg pt-16 pb-10" style={{borderTop:'1px solid var(--border)'}}>
      <div style={{width:'min(90%,1280px)', marginInline:'auto', paddingInline:'clamp(20px,4vw,60px)'}}>

        {/* Three-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">

          {/* Col 1 — Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-purple to-brand-indigo rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg shadow-brand-purple/30">
                M
              </div>
              <span className="font-black text-xl t-primary">
                Mohammed<span className="text-brand-purple">.</span>
              </span>
            </div>
            <p className="t-secondary text-sm leading-relaxed max-w-xs">
              Software developer building modern web experiences. Available for freelance &amp; full-time roles.
            </p>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <p className="text-xs uppercase tracking-widest t-muted font-bold mb-5">Navigation</p>
            <div className="flex flex-col gap-3">
              {navLinks.map(l => (
                <a key={l.href} href={l.href}
                  className="t-secondary hover:text-brand-purple text-sm font-semibold transition-colors duration-200 w-fit">
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3 — Connect */}
          <div>
            <p className="text-xs uppercase tracking-widest t-muted font-bold mb-5">Connect</p>
            <div className="flex flex-col gap-3">
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="t-secondary hover:text-brand-purple text-sm font-semibold transition-colors duration-200 w-fit">
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6"
          style={{borderTop:'1px solid var(--border)'}}>
          <p className="t-muted text-xs">© 2026 Mohammed. Built with React &amp; Tailwind v4.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs t-muted font-semibold">All systems go</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
