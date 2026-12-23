import { personalInfo } from '../../data/portfolio';

const socialLinks = [
  {
    label: 'GitHub',
    href: personalInfo.github,
    d: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22',
  },
  {
    label: 'LinkedIn',
    href: personalInfo.linkedin,
    d: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z',
  },
  {
    label: 'Email',
    href: personalInfo.email && `mailto:${personalInfo.email}`,
    d: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6',
  },
];

export default function Footer() {
  return (
    /* Footer always dark — same as contact section */
    <footer style={{ backgroundColor: '#14100E', borderTop: '1px solid rgba(244,237,228,0.06)', padding: '2rem 0' }}>
      <div
        className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        {/* Logo */}
        <div className="flex items-center gap-0.5">
          <span className="font-display text-lg font-bold" style={{ color: 'rgba(240,230,210,0.5)' }}>
            {personalInfo.name}
          </span>
          <span className="font-display text-xl leading-none font-bold" style={{ color: '#C17A2A', opacity: 0.7 }}>.</span>
        </div>

        {/* Credit */}
        <p className="text-xs font-display italic" style={{ color: '#7A6458' }}>
          Diseñado &amp; construido por {personalInfo.name} — {new Date().getFullYear()}
        </p>

        {/* Social links */}
        <div className="flex gap-4">
          {socialLinks.filter(({ href }) => href).map(({ label, href, d }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              style={{ color: 'rgba(122,100,88,0.8)', display: 'flex', transition: 'color 0.3s ease' }}
              onMouseEnter={e => e.currentTarget.style.color = '#C17A2A'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(122,100,88,0.8)'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={d} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
