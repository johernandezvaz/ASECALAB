'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type RevealProps = {
  /** Posición en un grid: retrasa 100 ms por elemento, con tope de 300 ms. */
  index?: number
  className?: string
  children: ReactNode
}

// Entrada al hacer scroll (DESIGN.md 3.9)
const Reveal = ({ index = 0, className, children }: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.3), ease: [0, 0, 0.2, 1] }}
    viewport={{ once: true }}
    className={className}
  >
    {children}
  </motion.div>
)

export default Reveal
