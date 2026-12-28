'use client'

import { useState, useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import Reveal from './Reveal'
import IconButton from './ui/IconButton'
import PhotoFrame from './ui/PhotoFrame'
import SectionHeading from './ui/SectionHeading'

const SLIDE_INTERVAL = 6000

// `alt` incluye el texto que trae cada imagen (DESIGN.md 6, regla 8)
const services = [
  {
    image: "/assets/slide-1.png",
    title: "Materiales",
    description: "Pruebas especializadas en diversos materiales",
    alt: "Ensayos de materiales: textiles, metales ferrosos y no ferrosos, polímeros, cartón y papel, odontológicos, cerámicos, entre otros."
  },
  {
    image: "/assets/slide-2.png",
    title: "Polímeros",
    description: "Análisis y ensayos de materiales poliméricos",
    alt: "Muestras poliméricas: ensayo de tensión en materiales poliméricos, ensayo de compresión, ensayo de flexión especificación ASTM D790, dureza Shore “A” y “D”, ensayo de tensión en O-rings (prueba destructiva), ensayo de resistencia a la perforación (punzadura)."
  },
  {
    image: "/assets/slide-3.png",
    title: "Metálicas",
    description: "Pruebas mecánicas en estructuras metálicas",
    alt: "Muestras metálicas: ensayo de tensión, ensayo de tensión para aluminio, ensayos de tensión en soldaduras, ensayo de flexión, doblez en materiales soldados, Nick Break, dureza Rockwell “B” y “C”, resistencia al corte en tornillos, ensayo de resistencia a la adhesión, Bend Yield en alambres, ensayo de compresión, determinación de valor “n” en láminas, Spring Rate a resortes (factor K), resistencia al impacto Bend Yield, ensayo de adhesión en base a especificación del cliente (prueba destructiva), ensayo de microdureza."
  },
  {
    image: "/assets/slide-4.png",
    title: "Madera",
    description: "Ensayos mecánicos en materiales de madera",
    alt: "Ensayos mecánicos en madera: flexión estática, compresión paralela al grano, impacto en flexión, compresión perpendicular al grano, dureza, corte paralelo al grano, escote (clevaje), tensión paralela al grano, tensión perpendicular al grano, Pull Test en clavos, gravedad específica y contracción, contracción radial y tangencial, determinación de humedad, masa y variación permitida."
  },
  {
    image: "/assets/slide-5.png",
    title: "Misceláneos",
    description: "Pruebas diversas en materiales especiales",
    alt: "Ensayos misceláneos: resistencia a la adhesión, Peel Test en cintas, determinación de espesor de recubrimiento, ensayo de compresión a materiales de construcción, carga sostenida por “X” periodo de tiempo, metalografía (prueba destructiva), coeficiente de fricción, Drop Test y muchos más."
  },
  {
    image: "/assets/slide-6.png",
    title: "Cartón y Papel",
    description: "Análisis de resistencia en materiales de papel",
    alt: "Muestras cartón y papel: ensayo de tensión, ensayo Tear, ensayo ETC TAPPI 809, compresión estática, compresión en flautas, ensayo de flexión."
  }
]

// Todos los slides comparten celda: el alto es el del mayor y los controles no se mueven.
const slideClasses = (active: boolean) =>
  `col-start-1 row-start-1 transition-opacity duration-600 ease-in-out ${active ? 'opacity-100' : 'opacity-0'}`

const Services = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const reducedMotion = useReducedMotion()

  const isPlaying = !isPaused && !isHovered && !isFocused && !reducedMotion

  useEffect(() => {
    if (!isPlaying) return
    const timeout = setTimeout(() => {
      setCurrentSlide((currentSlide + 1) % services.length)
    }, SLIDE_INTERVAL)
    return () => clearTimeout(timeout)
  }, [isPlaying, currentSlide])

  const move = (step: number) => setCurrentSlide((prev) => (prev + step + services.length) % services.length)

  return (
    <section id="services" className="section-padding bg-bg">
      <div className="container-custom">
        <Reveal>
          <SectionHeading eyebrow="Servicios" title="Explora nuestro catálogo" />
        </Reveal>

        <div
          role="group"
          aria-roledescription="carrusel"
          aria-label="Servicios"
          className="max-w-5xl"
          // Solo mouse: en pantallas táctiles el "hover" se queda pegado después de tocar
          onPointerEnter={(event) => event.pointerType === 'mouse' && setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          // Solo focus de teclado: si no, "Reanudar" no tendría efecto al tocarlo
          onFocus={(event) => setIsFocused(event.target.matches(':focus-visible'))}
          onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setIsFocused(false)}
        >
          <div className="grid">
            {services.map((service, index) => (
              <div
                key={service.title}
                aria-hidden={index === currentSlide ? undefined : true}
                className={slideClasses(index === currentSlide)}
              >
                <PhotoFrame
                  kind="graphic"
                  src={service.image}
                  alt={service.alt}
                  width={1200}
                  height={628}
                  sizes="(min-width: 1088px) 1024px, 100vw"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="grid" aria-live={isPlaying ? 'off' : 'polite'}>
              {services.map((service, index) => (
                <div
                  key={service.title}
                  aria-hidden={index === currentSlide ? undefined : true}
                  className={slideClasses(index === currentSlide)}
                >
                  <h3 className="text-2xl font-medium text-primary">{service.title}</h3>
                  <p className="mt-2 text-base text-text-muted">{service.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div className="flex gap-2">
                <IconButton icon={ChevronLeft} label="Servicio anterior" variant="outline" onClick={() => move(-1)} />
                <IconButton icon={ChevronRight} label="Servicio siguiente" variant="outline" onClick={() => move(1)} />
                {/* Con movimiento reducido no hay avance automático que pausar */}
                <IconButton
                  icon={isPaused ? Play : Pause}
                  label={isPaused ? 'Reanudar avance automático' : 'Pausar avance automático'}
                  variant="outline"
                  className="motion-reduce:hidden"
                  onClick={() => setIsPaused(!isPaused)}
                />
              </div>
              <div className="flex">
                {services.map((service, index) => (
                  <button
                    key={service.title}
                    type="button"
                    aria-label={`Ver ${service.title}`}
                    aria-current={index === currentSlide ? 'true' : undefined}
                    onClick={() => setCurrentSlide(index)}
                    className="flex size-11 items-center justify-center rounded-full"
                  >
                    <span
                      className={`h-3 rounded-full transition-colors ${
                        index === currentSlide ? 'w-8 bg-accent' : 'w-3 bg-border-strong'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
