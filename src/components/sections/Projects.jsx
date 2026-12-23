import { projects } from '../../data/portfolio';

export default function Projects() {
  return (
    <section
      id="proyectos"
      className="py-28"
      style={{ backgroundColor: 'var(--c-bg-alt)', transition: 'background-color 0.4s ease' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="section-label reveal mb-4">Proyectos</p>
            <h2
              className="font-display italic font-bold leading-tight reveal reveal-delay-1"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 3.8rem)',
                color: 'var(--c-ink)',
                transition: 'color 0.4s ease',
              }}
            >
              Lo que<br/>
              <span style={{ color: 'var(--c-amber)' }}>he hecho.</span>
            </h2>
          </div>
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={`project-card p-8 reveal reveal-delay-${i % 4}`}
            >
              {/* Card header */}
              <div className="flex justify-between items-start mb-6">
                <span
                  className="font-display italic text-sm"
                  style={{ color: 'var(--c-amber)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className="text-xs px-3 py-1 rounded-full"
                  style={{
                    color: 'var(--c-ink-muted)',
                    border: '1px solid var(--c-border-mid)',
                    transition: 'color 0.4s ease, border-color 0.4s ease',
                  }}
                >
                  {p.tag}
                </span>
              </div>

              {/* Title */}
              <h3
                className="font-display italic font-bold mb-3"
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 1.85rem)',
                  color: 'var(--c-ink)',
                  lineHeight: 1.2,
                  transition: 'color 0.4s ease',
                }}
              >
                {p.title}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: 'var(--c-ink-mid)', transition: 'color 0.4s ease' }}
              >
                {p.desc}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="tech-tag text-xs px-2.5 py-1 rounded-sm"
                    style={{ fontSize: '0.75rem' }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium flex items-center gap-1.5 transition-colors duration-300"
                  style={{ color: 'var(--c-amber)' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--c-ink)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--c-amber)'}
                >
                  Ver proyecto
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
