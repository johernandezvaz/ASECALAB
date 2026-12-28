'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Button from './ui/Button'

const entrance = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0, 0, 0.2, 1] as const },
})

const Hero = () => {
  return (
    <section
      id="inicio"
      className="on-inverse relative m-2 flex min-h-[calc(100svh-6.5rem)] items-end overflow-hidden rounded-3xl md:m-4 md:rounded-4xl"
    >
      <Image src="/assets/hero_section.jpg" alt="" fill sizes="100vw" className="object-cover" priority fetchPriority="high" />
      <div className="hero-overlay absolute inset-0 z-0"></div>

      {/* Desde lg el texto se alinea con el logo del navbar y no pasa del 60 % del marco: ahí el overlay aún cubre al 80 % */}
      <div className="relative z-10 w-full p-6 lg:w-3/5 lg:py-16 lg:pr-0 lg:pl-[max(4rem,calc(50%-38rem))]">
        <motion.h1
          {...entrance()}
          className="text-balance text-4xl font-medium text-text-inverse md:text-5xl lg:text-display"
        >
          Laboratorio de<br />
          Pruebas Mecánicas
        </motion.h1>

        <motion.p
          {...entrance(0.1)}
          className="mt-6 max-w-3xl text-xl font-normal text-text-inverse-muted md:text-2xl"
        >
          Asesoría y Capacitación de Ensayos Mecánicos
        </motion.p>

        <motion.div {...entrance(0.2)} className="mt-6">
          <Button href="#contact" size="lg">
            Contáctanos
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
