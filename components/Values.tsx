import { Target, Eye, Heart } from 'lucide-react'
import Image from 'next/image'
import Reveal from './Reveal'
import Card, { CardText, CardTitle } from './ui/Card'
import SectionHeading from './ui/SectionHeading'

const statements = [
  {
    icon: Target,
    title: "Misión",
    description: "Contribuir a la industria ofreciendo nuestros servicios como proveedor de laboratorio de pruebas mecánicas, metalografía y microscopía óptica, verificando el cumplimiento de los estándares nacionales e internacionales en sus productos y materia prima. Así como asesorar y capacitar en la implementación de ensayos mecánicos, metalográficos u ópticos."
  },
  {
    icon: Eye,
    title: "Visión",
    description: "Ser líder a nivel local, estatal, nacional e internacional, entendiendo al cliente y proporcionándole servicios de pruebas mecánicas, metalografía y microscopía óptica, eficaces y confiables con informes de resultados oportunos y con tiempo de entrega acorde a sus necesidades. Así como asesorar y capacitar, transmitiendo conocimientos para la formación de recurso humano de nuevas generaciones."
  }
]

const values = [
  {
    title: "Transparencia",
    description: "Lo que se ofrece se cumple, no hay letras chiquitas."
  },
  {
    title: "Honestidad",
    description: "Ética y confidencialidad en sus productos y resultados."
  },
  {
    title: "Coherencia como valor empresarial",
    description: "Los compromisos internos y externos se respetan y están en constante retroalimentación con nuestros clientes."
  },
  {
    title: "Puntualidad en las entregas",
    description: "Entendemos y nos ponemos en los zapatos del cliente, por lo que la fecha que se establece, se cumple, llueva, truene o relampaguee."
  },
  {
    title: "Excelencia",
    description: "Los que formamos parte de esta empresa, estamos en constante búsqueda de la excelencia, buscando mejorar día a día."
  },
  {
    title: "Adaptabilidad",
    description: "Nos adaptamos a las necesidades del cliente, ya que entendemos los imprevistos y urgencias en una línea de producción."
  },
  {
    title: "Constancia",
    description: "Somos constantes y perseverantes en los objetivos que nos trazamos."
  },
  {
    title: "Cercanía",
    description: "Somos cercanos a nuestros clientes, haciéndonos partícipes en su filosofía corporativa, ya que ellos son parte del crecimiento de nuestra empresa."
  }
]

const Values = () => {
  return (
    <section id="values" className="section-padding bg-bg">
      <div className="container-custom">
        {/* La imagen es un fondo abstracto: va en un panel con overlay y el encabezado encima */}
        <Reveal>
          <Card variant="panel" className="relative flex aspect-video items-end md:aspect-[4/1]">
            <div className="absolute inset-0 z-0 overflow-hidden rounded-[inherit]">
              <Image
                src="/assets/background.jpg"
                alt=""
                fill
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/80"></div>
            </div>
            <SectionHeading tone="inverse" title="Misión, Visión, Valores" className="relative z-10 mb-0!" />
          </Card>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {statements.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} index={index}>
              <Card variant="feature" className="h-full">
                <Icon size={48} strokeWidth={1.5} aria-hidden="true" className="text-primary" />
                <CardTitle variant="feature" className="mt-6">
                  {title}
                </CardTitle>
                <CardText variant="feature" className="mt-6">
                  {description}
                </CardText>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <Heart size={48} strokeWidth={1.5} aria-hidden="true" className="text-primary" />
          <CardTitle variant="feature" className="mt-6">
            Valores
          </CardTitle>
        </Reveal>
        <dl className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <Reveal key={value.title} index={index % 3} className="border-t border-border pt-6">
              <dt className="text-lg font-medium text-primary">{value.title}</dt>
              <dd className="mt-2 text-base text-text-muted">{value.description}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Values
