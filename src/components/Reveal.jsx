import { motion } from 'framer-motion'

export const Reveal = ({ children, delay = 0, y = 24, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
)
