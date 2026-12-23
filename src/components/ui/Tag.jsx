/**
 * Chip/badge para mostrar tecnologías o categorías.
 * Props:
 * - label: texto
 * - variant: 'default' | 'accent' | 'outline'
 */
export default function Tag({ label, variant = 'default' }) {
  const styles = {
    default: {
      background: 'var(--surface-2)',
      color: 'var(--text-muted)',
      border: '1px solid var(--border)',
    },
    accent: {
      background: 'var(--accent)',
      color: 'var(--bg)',
      border: '1px solid var(--accent)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--accent)',
      border: '1px solid var(--accent)',
    },
  };

  return (
    <span
      style={{
        ...styles[variant],
        display: 'inline-block',
        padding: '3px 10px',
        borderRadius: '99px',
        fontSize: '0.72rem',
        fontWeight: 500,
        letterSpacing: '0.03em',
        fontFamily: 'var(--font-sans)',
        lineHeight: 1.6,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
}
