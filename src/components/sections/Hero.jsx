import { HeroIllustration, AbstractLineWork } from '../ui/Illustrations';
import { personalInfo } from '../../data/portfolio';

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      {/* Background texture — currentColor adapts via parent color var */}
      <div className="absolute inset-0 pointer-events-none">
        <AbstractLineWork
          className="absolute right-0 top-0 w-[55%] h-full opacity-35"
          style={{ color: 'var(--c-ink-mid)' }}
        />
      </div>


      <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center py-16">
        {/* Left — text */}
        <div>
          <p className="section-label animate-fade-up mb-5" style={{ animationDelay: '0.1s' }}>
            Hola, soy
          </p>

          <h1
            className="font-display italic font-black leading-[0.9] animate-fade-up"
            style={{
              fontSize: 'clamp(4.5rem, 10vw, 7.5rem)',
              color: 'var(--c-ink)',
              animationDelay: '0.2s',
              transition: 'color 0.4s ease',
            }}
          >
            {personalInfo.name}
            <span style={{ color: 'var(--c-amber)' }} className="not-italic">.</span>
          </h1>

          <h2
            className="font-display font-light mt-4 animate-fade-up"
            style={{
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              color: 'var(--c-ink-muted)',
              animationDelay: '0.35s',
              transition: 'color 0.4s ease',
            }}
          >
            {personalInfo.role}
          </h2>

          <p
            className="mt-6 leading-relaxed max-w-md text-base animate-fade-up"
            style={{
              color: 'var(--c-ink-mid)',
              animationDelay: '0.45s',
              transition: 'color 0.4s ease',
            }}
          >
            {personalInfo.tagline}
          </p>

          {/* CTAs */}
          <div
            className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up"
            style={{ animationDelay: '0.55s' }}
          >
            <a
              href="#proyectos"
              className="relative overflow-hidden px-7 py-3.5 font-medium text-sm rounded-sm tracking-wide transition-all duration-300 group"
              style={{
                background: 'var(--c-amber)',
                color: 'var(--c-bg)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--c-amber-hover)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--c-amber)'}
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="px-7 py-3.5 font-medium text-sm rounded-sm tracking-wide transition-all duration-300"
              style={{
                border: '1px solid var(--c-border-strong)',
                color: 'var(--c-ink)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--c-amber)';
                e.currentTarget.style.color = 'var(--c-amber)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--c-border-strong)';
                e.currentTarget.style.color = 'var(--c-ink)';
              }}
            >
              Contactar
            </a>
          </div>

          {/* Social icons */}
          <div className="mt-8 flex gap-5 animate-fade-up" style={{ animationDelay: '0.65s' }}>
            {[
              { label: 'GitHub',   href: personalInfo.github,   icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22' },
              { label: 'LinkedIn', href: personalInfo.linkedin, icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z' },
            ].filter(({ href }) => href).map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="transition-colors duration-300"
                style={{ color: 'var(--c-ink-muted)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--c-amber)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--c-ink-muted)'}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Right — illustration: color context sets currentColor for all ink strokes */}
        <div
          className="flex justify-center items-center animate-fade-in"
          style={{ animationDelay: '0.3s', color: 'var(--c-ink)' }}
        >
          <div className="relative w-full max-w-md aspect-square animate-drift-slow">
            <HeroIllustration />
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="section-label text-[0.6rem]">scroll</span>
        <svg className="animate-scroll-down" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--c-amber)' }}>
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>
    </section>
  );
}
