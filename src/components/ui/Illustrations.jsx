/* ─── Decorative SVG Illustrations ─────────────────────────────────────── */

/**
 * InkEyeIllustration — decoración pequeña del ojo (usada en Contact).
 * Usa currentColor para adaptar al contenedor.
 */
export function InkEyeIllustration({ className = "" }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Lashes / radiating lines */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const r1 = 72, r2 = 96 + (i % 3) * 6;
        const x1 = 100 + r1 * Math.cos(angle), y1 = 100 + r1 * Math.sin(angle);
        const x2 = 100 + r2 * Math.cos(angle), y2 = 100 + r2 * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="currentColor"
            strokeWidth={i % 4 === 0 ? 0.8 : 0.4}
            strokeOpacity={0.4}
            style={{
              strokeDasharray: 1000,
              strokeDashoffset: 1000,
              animation: `inkDraw 1.4s ${0.04 * i}s cubic-bezier(0.16,1,0.3,1) forwards`,
            }}
          />
        );
      })}
      {/* Cross-hatch texture */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`h${i}`} x1={60} y1={85 + i * 4} x2={140} y2={85 + i * 4}
          stroke="currentColor" strokeWidth={0.3} strokeOpacity={0.18} clipPath="url(#eye-clip)" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`v${i}`} x1={65 + i * 10} y1={76} x2={65 + i * 10} y2={124}
          stroke="currentColor" strokeWidth={0.3} strokeOpacity={0.12} clipPath="url(#eye-clip)" />
      ))}
      <defs>
        <clipPath id="eye-clip"><ellipse cx="100" cy="100" rx="42" ry="28" /></clipPath>
      </defs>
      <ellipse cx="100" cy="100" rx="42" ry="28" stroke="currentColor" strokeWidth={1} strokeOpacity={0.6} />
      <circle cx="100" cy="100" r="18" stroke="currentColor" strokeWidth={1.2} strokeOpacity={0.7} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <line key={`iris${i}`}
            x1={100 + 8 * Math.cos(a)} y1={100 + 8 * Math.sin(a)}
            x2={100 + 17 * Math.cos(a)} y2={100 + 17 * Math.sin(a)}
            stroke="currentColor" strokeWidth={0.5} strokeOpacity={0.5}
          />
        );
      })}
      <circle cx="100" cy="100" r="7"
        fill="currentColor" fillOpacity={0.75}
        style={{ animation: 'pupilPulse 3s ease-in-out infinite' }}
      />
      <circle cx="103" cy="97" r="2" fill="white" fillOpacity={0.8} />
      <path d="M58 100 Q100 68 142 100" stroke="currentColor" strokeWidth={1.5} strokeOpacity={0.7}
        style={{ strokeDasharray: 100, strokeDashoffset: 100, animation: 'inkDraw 1s 0.2s ease forwards' }} />
      <path d="M58 100 Q100 124 142 100" stroke="currentColor" strokeWidth={1} strokeOpacity={0.5}
        style={{ strokeDasharray: 100, strokeDashoffset: 100, animation: 'inkDraw 1s 0.4s ease forwards' }} />
    </svg>
  );
}

/**
 * HeroIllustration — ilustración principal del ojo con trazos detallados.
 * Todos los trazos de tinta usan `currentColor` para adaptarse al modo claro/oscuro.
 * Los acentos ámbar permanecen hardcodeados para consistencia de marca.
 */
export function HeroIllustration() {
  const cx = 230, cy = 240;

  const eyeLashes = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    const lx = 90 + t * 280;
    const ly = cy - Math.sin(t * Math.PI) * 90;
    return { x1: lx, y1: ly, x2: lx + (i % 2 === 0 ? -3 : 3), y2: ly - 14 - (i % 3) * 5 };
  });
  const eyeLashesBottom = Array.from({ length: 10 }, (_, i) => {
    const t = i / 9;
    const lx = 100 + t * 260;
    const ly = cy + Math.sin(t * Math.PI) * 72;
    return { x1: lx, y1: ly, x2: lx + (i % 2 === 0 ? -2 : 2), y2: ly + 9 + (i % 3) * 3 };
  });

  return (
    <svg
      viewBox="0 0 460 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-full"
    >
      <defs>
        <clipPath id="iris-clip">
          <circle cx={cx} cy={cy} r={42} />
        </clipPath>
        <clipPath id="eye-clip-main">
          <ellipse cx={cx} cy={cy} rx={140} ry={92} />
        </clipPath>
      </defs>

      {/* Background grid — amber tint, stays consistent */}
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={24 + i * 22} x2="460" y2={24 + i * 22}
          stroke="#C17A2A" strokeWidth={0.25} strokeOpacity={0.12} />
      ))}
      {Array.from({ length: 17 }).map((_, i) => (
        <line key={`v${i}`} x1={20 + i * 26} y1="0" x2={20 + i * 26} y2="480"
          stroke="#C17A2A" strokeWidth={0.25} strokeOpacity={0.08} />
      ))}

      {/* Outer circle frames — currentColor adapts to theme */}
      <circle cx={cx} cy={cy} r={185}
        stroke="currentColor" strokeWidth={0.6} strokeOpacity={0.18}
        style={{ strokeDasharray: 1163, strokeDashoffset: 1163, animation: 'inkDraw 2.8s 0.2s ease forwards' }} />
      <circle cx={cx} cy={cy} r={160}
        stroke="#C17A2A" strokeWidth={0.4} strokeOpacity={0.22}
        style={{ strokeDasharray: 1005, strokeDashoffset: 1005, animation: 'inkDraw 2.8s 0.5s ease forwards' }} />

      {/* Cross-hatch inside eye shape — currentColor */}
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={`eh${i}`} x1={90} y1={165 + i * 11} x2={370} y2={165 + i * 11}
          stroke="currentColor" strokeWidth={0.3} strokeOpacity={0.14} clipPath="url(#eye-clip-main)" />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={`ev${i}`} x1={110 + i * 25} y1={150} x2={110 + i * 25 - 30} y2={330}
          stroke="currentColor" strokeWidth={0.25} strokeOpacity={0.09} clipPath="url(#eye-clip-main)" />
      ))}

      {/* Upper eyelid — currentColor, main ink stroke */}
      <path d={`M90 ${cy} Q${cx} ${cy - 95} 370 ${cy}`}
        stroke="currentColor" strokeWidth={2.2} strokeOpacity={0.8}
        style={{ strokeDasharray: 340, strokeDashoffset: 340, animation: 'inkDraw 1.1s 0.4s ease forwards' }} />
      {/* Lower eyelid */}
      <path d={`M90 ${cy} Q${cx} ${cy + 78} 370 ${cy}`}
        stroke="currentColor" strokeWidth={1.4} strokeOpacity={0.6}
        style={{ strokeDasharray: 310, strokeDashoffset: 310, animation: 'inkDraw 1.1s 0.6s ease forwards' }} />

      {/* Tear duct dots */}
      <circle cx={90} cy={cy} r={2.5} fill="currentColor" fillOpacity={0.4} />
      <circle cx={370} cy={cy} r={2} fill="currentColor" fillOpacity={0.3} />

      {/* Iris outer ring */}
      <circle cx={cx} cy={cy} r={62}
        stroke="currentColor" strokeWidth={1.6} strokeOpacity={0.7}
        style={{ strokeDasharray: 389, strokeDashoffset: 389, animation: 'inkDraw 1s 0.8s ease forwards' }} />
      <circle cx={cx} cy={cy} r={48}
        stroke="currentColor" strokeWidth={0.8} strokeOpacity={0.45}
        style={{ strokeDasharray: 301, strokeDashoffset: 301, animation: 'inkDraw 1s 1.0s ease forwards' }} />

      {/* Iris radial lines */}
      {Array.from({ length: 20 }).map((_, i) => {
        const a = (i / 20) * Math.PI * 2;
        return (
          <line key={i}
            x1={cx + 22 * Math.cos(a)} y1={cy + 22 * Math.sin(a)}
            x2={cx + 47 * Math.cos(a)} y2={cy + 47 * Math.sin(a)}
            stroke="currentColor" strokeWidth={0.5} strokeOpacity={0.4}
          />
        );
      })}

      {/* Iris cross-hatch */}
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`ich${i}`} x1={cx - 48} y1={cy - 22 + i * 6} x2={cx + 48} y2={cy - 22 + i * 6}
          stroke="currentColor" strokeWidth={0.3} strokeOpacity={0.2} clipPath="url(#iris-clip)" />
      ))}

      {/* Pupil */}
      <circle cx={cx} cy={cy} r={20}
        fill="currentColor" fillOpacity={0.9}
        style={{ animation: 'pupilPulse 3.5s ease-in-out infinite' }} />

      {/* Specular highlights — always white */}
      <circle cx={cx + 9} cy={cy - 9} r={5.5} fill="white" fillOpacity={0.92} />
      <circle cx={cx - 7} cy={cy + 8} r={2.5} fill="white" fillOpacity={0.4} />

      {/* Top lashes — currentColor */}
      {eyeLashes.map((l, i) => (
        <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
          stroke="currentColor"
          strokeWidth={i % 3 === 0 ? 1.2 : 0.7}
          strokeOpacity={0.7}
          strokeLinecap="round"
        />
      ))}
      {/* Bottom lashes — currentColor */}
      {eyeLashesBottom.map((l, i) => (
        <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
          stroke="currentColor" strokeWidth={0.6} strokeOpacity={0.45} strokeLinecap="round" />
      ))}

      {/* Ambient radiating lines — amber accent, always visible */}
      {Array.from({ length: 20 }).map((_, i) => {
        const a = (i / 20) * Math.PI * 2;
        const r1 = 170, r2 = 185 + (i % 4) * 10;
        return (
          <line key={i}
            x1={cx + r1 * Math.cos(a)} y1={cy + r1 * Math.sin(a)}
            x2={cx + r2 * Math.cos(a)} y2={cy + r2 * Math.sin(a)}
            stroke="#C17A2A" strokeWidth={0.5} strokeOpacity={0.28}
          />
        );
      })}

      {/* Floating amber dots — amber accent, always visible */}
      {[
        { x: 50,  y: 80,  r: 4,   delay: 0 },
        { x: 405, y: 55,  r: 3,   delay: 1.5 },
        { x: 425, y: 390, r: 5,   delay: 0.8 },
        { x: 28,  y: 415, r: 3.5, delay: 2.2 },
        { x: 230, y: 462, r: 4.5, delay: 1.1 },
      ].map(({ x, y, r, delay }, i) => (
        <circle key={i} cx={x} cy={y} r={r}
          fill="#C17A2A" fillOpacity={0.45}
          style={{ animation: `drift ${7 + delay}s ${delay}s ease-in-out infinite` }}
        />
      ))}

      {/* Corner brackets — amber accent */}
      <g stroke="#C17A2A" strokeWidth={0.9} strokeOpacity={0.45}>
        <path d="M10 26 L10 10 L26 10" />
        <path d="M434 10 L450 10 L450 26" />
        <path d="M10 454 L10 470 L26 470" />
        <path d="M434 470 L450 470 L450 454" />
      </g>

      {/* Botanical frond — currentColor, subtle */}
      <g stroke="currentColor" strokeOpacity={0.15}>
        <path d="M375 415 Q415 375 435 315 Q445 275 425 245" strokeWidth={1} />
        <path d="M375 415 Q365 365 385 325" strokeWidth={0.5} />
        <path d="M375 415 Q335 385 315 345" strokeWidth={0.5} />
        <path d="M22 95 Q17 145 37 195 Q47 235 27 265" strokeWidth={0.7} />
      </g>

      {/* Archival caption — amber */}
      <text x="20" y="472" fill="#C17A2A" fillOpacity={0.5} fontSize="8.5"
        fontFamily="'Playfair Display', serif" fontStyle="italic">
        fig. 001 — estudio del ojo
      </text>
    </svg>
  );
}

/**
 * AbstractLineWork — fondo de líneas decorativas en la sección Hero.
 * Usa currentColor para adaptarse al tema.
 */
export function AbstractLineWork({ className = "", style = {} }) {
  return (
    <svg viewBox="0 0 320 240" className={className} style={style} fill="none" aria-hidden="true">
      {Array.from({ length: 30 }).map((_, i) => (
        <line key={i}
          x1={0} y1={8 + i * 7.5}
          x2={280 + (i % 3) * 14} y2={8 + i * 7.5 + (i % 5 - 2) * 2}
          stroke="currentColor" strokeWidth={i % 6 === 0 ? 0.8 : 0.4}
          strokeOpacity={0.2 + (i % 4) * 0.05}
        />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={`d1${i}`} x1={220 + i * 8} y1={0} x2={220 + i * 8 - 60} y2={100}
          stroke="currentColor" strokeWidth={0.5} strokeOpacity={0.15} />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={`d2${i}`} x1={220} y1={i * 10} x2={310} y2={i * 10 - 30}
          stroke="currentColor" strokeWidth={0.4} strokeOpacity={0.12} />
      ))}
      <path d="M20 200 Q80 160 140 190 Q200 220 260 170" stroke="currentColor" strokeWidth={1} strokeOpacity={0.35} />
      <path d="M20 210 Q80 172 140 200 Q200 230 260 182" stroke="currentColor" strokeWidth={0.5} strokeOpacity={0.2} />
      <circle cx="60" cy="80" r="45" stroke="currentColor" strokeWidth={0.8} strokeOpacity={0.25} />
      <circle cx="60" cy="80" r="30" stroke="currentColor" strokeWidth={0.4} strokeOpacity={0.15} />
    </svg>
  );
}
