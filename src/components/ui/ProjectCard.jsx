import { motion } from 'framer-motion';
import { ExternalLink, GitBranch } from 'lucide-react';
import Tag from '../ui/Tag';

/**
 * Card de proyecto con:
 * - hover lift + sombra
 * - tags de tecnologías
 * - links a GitHub y demo (si existen)
 */
export default function ProjectCard({ project }) {
  const { title, description, tech, github, demo } = project;

  return (
    <motion.article
      whileHover={{ y: -6, boxShadow: 'var(--shadow-lg)' }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.75rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        boxShadow: 'var(--shadow-sm)',
        transition: 'border-color var(--transition)',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--accent)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.2rem',
            color: 'var(--text)',
            lineHeight: 1.3,
          }}
        >
          {title}
        </h3>

        {/* Links */}
        <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Código fuente de ${title}`}
              style={{
                color: 'var(--text-muted)',
                transition: 'color var(--transition)',
                display: 'flex',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              <GitBranch size={18} />
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Demo en vivo de ${title}`}
              style={{
                color: 'var(--text-muted)',
                transition: 'color var(--transition)',
                display: 'flex',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Description */}
      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65, flex: 1 }}>
        {description}
      </p>

      {/* Tech tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {tech.map((t) => (
          <Tag key={t} label={t} variant="default" />
        ))}
      </div>
    </motion.article>
  );
}
