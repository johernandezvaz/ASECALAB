'use client'

import type { ReactNode } from 'react'
import { MotionConfig } from 'framer-motion'

const MotionProvider = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
)

export default MotionProvider
