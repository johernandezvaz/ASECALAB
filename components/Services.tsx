import Image from 'next/image'
import Reveal from './Reveal'
import SectionHeading from './ui/SectionHeading'
import Tabs from './ui/Tabs'

type Service = {
  id: string
  /** Texto de la pestaña. */
  title: string
  description: string
  heading: string
  items: string[]
  /** Cierre de la lista. No cuenta como concepto. */
  closing?: string
  /** Archivos de /assets/catalogo. Si hay varios, se muestran en franjas. */
  textures: string[]
  /** Fondo del panel: colores exclusivos del catálogo (DESIGN.md 3.2). */
  background: string
}

// También alimenta los datos estructurados (StructuredData.tsx)
export const services: Service[] = [
  {
    id: 'materiales',
    title: 'Materiales',
    description: 'Pruebas especializadas en diversos materiales',
    heading: 'Ensayos de materiales',
    items: [
      'Textiles',
      'Metales ferrosos y no ferrosos',
      'Polímeros',
      'Cartón y Papel',
      'Odontológicos',
      'Cerámicos'
    ],
    closing: '… entre otros',
    textures: ['polimeros', 'metales', 'madera', 'miscelaneos', 'carton-papel'],
    background: 'bg-surface-inverse'
  },
  {
    id: 'polimeros',
    title: 'Polímeros',
    description: 'Análisis y ensayos de materiales poliméricos',
    heading: 'Muestras poliméricas',
    items: [
      'Ensayo de Tensión en materiales poliméricos',
      'Ensayo de Compresión',
      'Ensayo de Flexión especificación: ASTM D790',
      'Dureza Shore “A” y “D”',
      'Ensayo de Tensión en O-rings (Prueba destructiva)',
      'Ensayo de Resistencia a la perforación (Punzudura)'
    ],
    textures: ['polimeros'],
    background: 'bg-catalog-polymer'
  },
  {
    id: 'metalicas',
    title: 'Metálicas',
    description: 'Pruebas mecánicas en estructuras metálicas',
    heading: 'Muestras metálicas',
    items: [
      'Ensayo de Tensión',
      'Ensayo de Tensión para aluminio',
      'Ensayos de Tensión en soldaduras',
      'Ensayo de Flexión',
      'Doblez en materiales soldados',
      'Nick Break',
      'Dureza Rockwell “B” y “C”',
      'Resistencia al Corte en tornillos',
      'Ensayo de Resistencia a la adhesión',
      'Bend Yield en alambres',
      'Ensayo de Compresión',
      'Determinación de valor “n” en láminas',
      'Spring Rate a resortes (Factor K)',
      'Resistencia al impacto Bend Yield',
      'Ensayo de Adhesión en base a especificación del cliente. (Prueba destructiva)',
      'Ensayo de microdureza'
    ],
    textures: ['metales'],
    background: 'bg-catalog-metal'
  },
  {
    id: 'madera',
    title: 'Madera',
    description: 'Ensayos mecánicos en materiales de madera',
    heading: 'Ensayos mecánicos en madera',
    items: [
      'Flexión Estática',
      'Compresión Paralela al grano',
      'Impacto en Flexión',
      'Compresión perpendicular al grano',
      'Dureza',
      'Corte Paralelo al grano',
      'Escote (Clevaje)',
      'Tensión Paralela al grano',
      'Tensión Perpendicular al grano',
      'Pull Test en clavos',
      'Gravedad Específica y Contracción',
      'Contracción Radial y Tangencial',
      'Determinación de Humedad',
      'Masa y Variación permitida'
    ],
    textures: ['madera'],
    background: 'bg-catalog-wood'
  },
  {
    id: 'miscelaneos',
    title: 'Misceláneos',
    description: 'Pruebas diversas en materiales especiales',
    heading: 'Ensayos misceláneos',
    items: [
      'Resistencia a la Adhesión',
      'Peel Test en cintas',
      'Determinación de Espesor de recubrimiento',
      'Ensayo de Compresión a materiales de construcción',
      'Carga sostenida por “X” periodo de tiempo',
      'Metalografía (Prueba destructiva)',
      'Coeficiente de Fricción',
      'Drop Test'
    ],
    closing: '…y muchos más',
    textures: ['miscelaneos'],
    background: 'bg-catalog-misc'
  },
  {
    id: 'carton-papel',
    title: 'Cartón y Papel',
    description: 'Análisis de resistencia en materiales de papel',
    heading: 'Muestras cartón y papel',
    items: [
      'Ensayo de Tensión',
      'Ensayo Tear',
      'Ensayo ETC TAPPI 809',
      'Compresión Estática',
      'Compresión en Flautas',
      'Ensayo de Flexión'
    ],
    textures: ['carton-papel'],
    background: 'bg-catalog-paper'
  }
]

const ServicePanel = ({ service }: { service: Service }) => (
  <>
    {/* Las texturas van siempre dentro del círculo: sus esquinas traen restos del slide original */}
    <div aria-hidden="true" className="relative w-full max-w-60 lg:max-w-none">
      <div className="catalog-dots absolute -left-2 -top-2 size-26" />
      <div className="relative aspect-square rounded-full rounded-bl-none bg-surface p-[5.5%]">
        <div className="flex size-full overflow-hidden rounded-full">
          {service.textures.map((texture) => (
            <div key={texture} className="relative flex-1">
              <Image
                src={`/assets/catalogo/${texture}.webp`}
                alt=""
                fill
                sizes="(min-width: 1024px) 330px, 214px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="relative z-10 min-w-0 text-text-inverse">
      <h3 className="text-balance text-2xl font-medium lg:text-4xl">{service.heading}</h3>
      <p className="mt-2 text-base text-text-inverse-muted">{service.description}</p>
      <ul className={`mt-6 grid gap-x-8 gap-y-2 text-base ${service.items.length > 8 ? 'md:grid-cols-2' : ''}`}>
        {[...service.items, ...(service.closing ? [service.closing] : [])].map((item) => (
          <li
            key={item}
            className="relative pl-4 before:absolute before:left-0 before:top-2.5 before:size-1.5 before:rounded-full before:bg-highlight"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>

    <div
      aria-hidden="true"
      className="absolute -bottom-10 -right-10 size-20 rounded-full bg-highlight lg:-bottom-20 lg:-right-20 lg:size-40"
    />
  </>
)

const Services = () => {
  return (
    <section id="services" className="section-padding bg-bg">
      <div className="container-custom">
        <Reveal>
          <SectionHeading eyebrow="Servicios" title="Explora nuestro catálogo" className="mb-8!" />
        </Reveal>

        <Tabs
          label="Servicios"
          items={services.map((service) => ({
            id: service.id,
            label: service.title,
            content: <ServicePanel service={service} />,
            panelClassName: `relative grid items-center gap-8 overflow-hidden rounded-4xl px-6 py-8 lg:min-h-140 lg:grid-cols-[370px_minmax(0,1fr)] lg:gap-16 lg:p-16 ${service.background}`
          }))}
        />
      </div>
    </section>
  )
}

export default Services
