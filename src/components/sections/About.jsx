import { about } from '../../data/portfolio';

export default function About() {
  return (
    <section id="sobre-mí" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">

        {/* Text */}
        <div className="max-w-2xl">
          <p className="section-label reveal mb-4">Sobre mí</p>

          <h2
            className="font-display italic font-bold leading-tight reveal reveal-delay-1 mb-8"
            style={{
              fontSize: 'clamp(2.8rem, 6vw, 3.8rem)',
              color: 'var(--c-ink)',
              transition: 'color 0.4s ease',
            }}
          >
            Aprender<br/>
            <span style={{ color: 'var(--c-amber)' }}>construyendo.</span>
          </h2>

          <div className="space-y-5 leading-relaxed reveal reveal-delay-2" style={{ color: 'var(--c-ink-mid)', transition: 'color 0.4s ease' }}>
            {about.map((text) => <p key={text}>{text}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
