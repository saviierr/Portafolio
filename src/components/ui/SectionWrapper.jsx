import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
  },
};

/**
 * Wrapper que aplica animación de entrada fade+slide-up
 * cuando la sección entra en el viewport.
 */
export default function SectionWrapper({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ delay }}
      className={`section-wrapper ${className}`}
    >
      {children}
    </motion.div>
  );
}
