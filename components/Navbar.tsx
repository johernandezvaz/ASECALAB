'use client'

import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import Button from './ui/Button'
import IconButton from './ui/IconButton'

const navItems = [
  { name: 'Inicio', href: '#', section: 'inicio' },
  { name: 'Misión, Visión, Valores', href: '#values', section: 'values' },
  { name: 'Servicios', href: '#services', section: 'services' },
  { name: 'Anuncios', href: '#announcements', section: 'announcements' },
  { name: 'Capacitaciones', href: '#certifications', section: 'certifications' },
]

const linkClasses =
  'flex items-center whitespace-nowrap rounded-full px-4 text-base font-medium text-primary transition-colors hover:bg-primary-subtle aria-[current=true]:underline decoration-accent decoration-2 underline-offset-8'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Cerrar menú al pasar al menú de escritorio
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Escape cierra el menú y devuelve el foco al botón
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // La sección activa es la que cruza una franja al 30 % de la ventana.
  // En secciones sin enlace propio no se marca ninguna.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          setActiveSection((current) => (isIntersecting ? target.id : current === target.id ? null : current))
        }
      },
      { rootMargin: '-30% 0px -69% 0px' }
    )
    navItems.forEach(({ section }) => {
      const element = document.getElementById(section)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  const renderLinks = (heightClass: string) =>
    navItems.map((item) => (
      <a
        key={item.name}
        href={item.href}
        aria-current={item.section === activeSection ? 'true' : undefined}
        className={`${linkClasses} ${heightClass}`}
        onClick={() => setIsOpen(false)}
      >
        {item.name}
      </a>
    ))

  return (
    <nav aria-label="Principal" className="sticky top-0 z-50 h-18 border-b border-border bg-bg">
      <div className="container-custom flex h-full items-center justify-between">
        <a href="#" className="shrink-0" onClick={() => setIsOpen(false)}>
          <Image src="/assets/ASE-CA LAB-02.png" alt="ASE-CA LAB Logo" width={60} height={60} className="h-12 w-auto" />
        </a>

        {/* Menú de escritorio */}
        <div className="hidden items-center lg:flex">
          {renderLinks('h-11')}
          <Button href="#contact" variant="secondary" className="ml-4">
            Contáctanos
          </Button>
        </div>

        <IconButton
          ref={menuButtonRef}
          icon={isOpen ? X : Menu}
          label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
          aria-controls="menu-movil"
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        />
      </div>

      {/* Menú móvil: el contenedor existe siempre para que aria-controls sea válido */}
      <div id="menu-movil" className="absolute inset-x-0 top-full lg:hidden">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0, 0, 0.2, 1] }}
              className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto bg-surface py-4 shadow-raised"
            >
              <div className="container-custom flex flex-col">
                {renderLinks('min-h-12')}
                <Button href="#contact" variant="secondary" className="mt-4 w-full" onClick={() => setIsOpen(false)}>
                  Contáctanos
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default Navbar
