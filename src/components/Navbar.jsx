import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { label: 'About',    href: '#about' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active,   setActive]   = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => { setActive(href); setMenuOpen(false); };

  return (
    <>
      <nav className={`nav-wrap fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 ${scrolled ? 'scrolled shadow-lg' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-purple to-brand-indigo rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg shadow-brand-purple/30 group-hover:scale-110 transition-transform duration-300">
              M
            </div>
            <span className="font-black text-xl tracking-tight t-primary group-hover:text-brand-purple transition-colors duration-300">
              Mohammed<span className="text-brand-purple">.</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNav(link.href)}
                className={`text-sm font-semibold transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-brand-purple after:rounded-full after:transition-all after:duration-300 ${
                  active === link.href ? 't-primary after:w-full' : 'nav-link after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: theme toggle + hamburger */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              className="w-9 h-9 rounded-full border theme-border flex items-center justify-center t-secondary hover:t-primary hover:border-brand-purple/40 hover:bg-brand-purple/10 transition-all duration-300"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <circle cx="12" cy="12" r="5"/>
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-3 min-w-[44px] min-h-[44px] items-center justify-center"
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-0.5 rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} style={{backgroundColor:'var(--t-primary)'}} />
              <span className={`block w-6 h-0.5 rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} style={{backgroundColor:'var(--t-primary)'}} />
              <span className={`block w-6 h-0.5 rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{backgroundColor:'var(--t-primary)'}} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        <div className={`drawer-bg absolute top-0 right-0 h-full w-72 border-l p-8 flex flex-col gap-6 transition-transform duration-500 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-purple to-brand-indigo rounded-xl flex items-center justify-center text-white font-black text-lg">M</div>
            <span className="font-black text-xl t-primary">Mohammed<span className="text-brand-purple">.</span></span>
          </div>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => handleNav(link.href)}
              className="t-secondary hover:t-primary font-semibold text-lg transition-colors duration-200 pb-4"
              style={{borderBottom:'1px solid var(--border)'}}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
