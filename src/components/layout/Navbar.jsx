import { useEffect, useState } from 'react';
import { personalInfo } from '../../data/portfolio';

const navLinks = [
  { label: "Inicio",    href: "#inicio",    id: "inicio" },
  { label: "Sobre mí",  href: "#sobre-mí",  id: "sobre-mí" },
  { label: "Proyectos", href: "#proyectos", id: "proyectos" },
  { label: "Skills",    href: "#skills",    id: "skills" },
  { label: "Contacto",  href: "#contacto",  id: "contacto" },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled]       = useState(false);
  const [menuOpen, setMenuOpen]       = useState(false);
  const [scrollPct, setScrollPct]     = useState(0);
  const [activeId, setActiveId]       = useState('inicio');
  const dark = theme === 'dark';

  /* Scroll: background + progress bar */
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 40);
      setScrollPct(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Active section detection */
  useEffect(() => {
    const ids = navLinks.map(l => l.id);
    const observers = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const io = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id); },
        { threshold: 0.25, rootMargin: '-10% 0px -60% 0px' }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach(io => io?.disconnect());
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500`}
      style={{
        paddingTop:    scrolled ? '0.75rem' : '1.25rem',
        paddingBottom: scrolled ? '0.75rem' : '1.25rem',
        backgroundColor: scrolled
          ? dark ? 'rgba(20,16,14,0.92)' : 'rgba(244,237,228,0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? `1px solid var(--c-border)` : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 24px rgba(26,18,16,0.07)' : 'none',
      }}
    >
      {/* Scroll progress bar */}
      {scrollPct > 0 && (
        <div
          className="scroll-progress"
          style={{ width: `${scrollPct}%` }}
        />
      )}

      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-0.5 group">
          <span
            className="font-display text-xl font-bold tracking-tight transition-colors duration-300"
            style={{ color: 'var(--c-ink)' }}
          >
            {personalInfo.name}
          </span>
          <span
            className="font-display text-2xl leading-none font-bold transition-colors duration-300"
            style={{ color: 'var(--c-amber)' }}
          >
            .
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href, id }) => (
            <li key={id}>
              <a
                href={href}
                className={`nav-link${activeId === id ? ' active' : ''}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Dark toggle + hamburger */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            style={{
              width: '36px', height: '36px',
              borderRadius: '50%',
              border: `1px solid var(--c-border-mid)`,
              background: 'transparent',
              color: 'var(--c-ink-muted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              transition: 'border-color 0.3s, color 0.3s, background-color 0.3s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--c-amber)';
              e.currentTarget.style.color = 'var(--c-amber)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--c-border-mid)';
              e.currentTarget.style.color = 'var(--c-ink-muted)';
            }}
          >
            {dark ? (
              /* Sun icon */
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="5"/>
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
              </svg>
            ) : (
              /* Moon icon */
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
              </svg>
            )}
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--c-ink-mid)' }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen
                ? <path d="M18 6L6 18M6 6l12 12"/>
                : <path d="M3 12h18M3 6h18M3 18h18"/>}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: dark ? 'rgba(20,16,14,0.97)' : 'rgba(244,237,228,0.97)',
            backdropFilter: 'blur(14px)',
            borderTop: `1px solid var(--c-border)`,
            padding: '0.5rem 1.5rem 1rem',
          }}
        >
          {navLinks.map(({ label, href, id }) => (
            <a
              key={id}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '0.75rem 0',
                fontSize: '0.9rem',
                color: activeId === id ? 'var(--c-amber)' : 'var(--c-ink-mid)',
                borderBottom: `1px solid var(--c-border)`,
                textDecoration: 'none',
                transition: 'color 0.25s',
              }}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
