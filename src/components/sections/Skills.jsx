import { skills } from '../../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="py-28">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-start">

        {/* Left — skill bars */}
        <div>
          <p className="section-label reveal mb-4">Skills</p>
          <h2
            className="font-display italic font-bold leading-tight reveal reveal-delay-1 mb-12"
            style={{
              fontSize: 'clamp(2.8rem, 6vw, 3.8rem)',
              color: 'var(--c-ink)',
              transition: 'color 0.4s ease',
            }}
          >
            Lo que<br/>
            <span style={{ color: 'var(--c-amber)' }}>uso.</span>
          </h2>

          <div className="space-y-8 reveal reveal-delay-2">
            {skills.map(({ group, items }) => (
              <div key={group}>
                <p className="text-sm font-medium mb-3" style={{ color: 'var(--c-ink)' }}>{group}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="tech-tag text-xs px-2.5 py-1 rounded-sm">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — abstract ink form */}
        <div className="reveal reveal-delay-2 relative">
          <div className="animate-drift">
            <svg
              viewBox="0 0 320 380"
              fill="none"
              className="w-full max-w-sm mx-auto"
              style={{ color: 'var(--c-ink-mid)' }}
            >
              {/* Large organic form */}
              <path
                d="M160 30 Q240 60 270 130 Q300 200 260 270 Q220 340 160 350 Q100 360 60 300 Q20 240 30 160 Q40 80 160 30Z"
                stroke="currentColor" strokeWidth={0.8} strokeOpacity={0.2}
                fill="var(--c-amber)" fillOpacity={0.04}
                style={{ strokeDasharray: 900, strokeDashoffset: 900, animation: 'inkDraw 3s 0.5s ease forwards' }}
              />
              {/* Inner form */}
              <path
                d="M160 70 Q220 90 240 150 Q260 210 230 260 Q200 310 160 320 Q120 330 90 290 Q60 250 65 180 Q70 110 160 70Z"
                stroke="currentColor" strokeWidth={0.5} strokeOpacity={0.15}
                style={{ strokeDasharray: 700, strokeDashoffset: 700, animation: 'inkDraw 2.5s 1s ease forwards' }}
              />
              {/* Cross-hatch */}
              {Array.from({ length: 18 }).map((_, i) => (
                <line key={i}
                  x1={80 + i * 10} y1={80} x2={80 + i * 10 - 40} y2={320}
                  stroke="currentColor" strokeWidth={0.35} strokeOpacity={0.1}
                />
              ))}
              {/* Center ornament */}
              <circle cx="160" cy="190" r="40"
                stroke="var(--c-amber)" strokeWidth={0.8} strokeOpacity={0.35}
                style={{ strokeDasharray: 251, strokeDashoffset: 251, animation: 'inkDraw 2s 1.5s ease forwards' }}
              />
              <circle cx="160" cy="190" r="24"
                stroke="var(--c-amber)" strokeWidth={0.5} strokeOpacity={0.25}
                style={{ strokeDasharray: 151, strokeDashoffset: 151, animation: 'inkDraw 2s 1.8s ease forwards' }}
              />
              {Array.from({ length: 8 }).map((_, i) => {
                const a = (i / 8) * Math.PI * 2;
                return (
                  <line key={i}
                    x1={160 + 12 * Math.cos(a)} y1={190 + 12 * Math.sin(a)}
                    x2={160 + 39 * Math.cos(a)} y2={190 + 39 * Math.sin(a)}
                    stroke="var(--c-amber)" strokeWidth={0.6} strokeOpacity={0.3}
                  />
                );
              })}
              <circle cx="160" cy="190" r="5" fill="var(--c-amber)" fillOpacity={0.5} />
              <text
                x="145" y="356"
                fill="var(--c-amber)" fillOpacity={0.45} fontSize="8"
                fontFamily="'Playfair Display', serif" fontStyle="italic"
              >
                forma &amp; función
              </text>
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}
