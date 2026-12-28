import { Award, BookOpen, Users } from 'lucide-react'
import Reveal from './Reveal'
import Card, { CardText, CardTitle } from './ui/Card'
import SectionHeading from './ui/SectionHeading'

const Certifications = () => {
  const certifications = [
    {
      title: "ISO/IEC-17025:2017",
      description: "(Norma NMX-EC-IMNC-17025:2018) Requisitos generales para competencia técnica de los Laboratorios de Ensayo y Calibración."
    },
    {
      title: "ASTM E8/E8M (NMX-B310)",
      description: "Propiedades Mecánicas de Tensión para Materiales Metálicos."
    },
    {
      title: "NMX-B-079-CANACERO",
      description: "Guía para la Preparación de Muestras Metalográficas ASTM E 3"
    },
    {
      title: "NMX-B-172-CANACERO",
      description: "Métodos de Ensayos Mecánicos para productos de acero ASTM A 370"
    },
    {
      title: "ASTM B557/B557M",
      description: "Propiedades Mecánicas de tensión para productos de forja, fundición de aluminio y aleaciones de magnesio."
    },
    {
      title: "ASTM E 646",
      description: "Exponentes de endurecimiento por deformación por tracción (valores n) de láminas metálicas."
    },
    {
      title: "NMX-B119-CANACERO",
      description: "Determinación de Dureza Rockwell en materiales metálicos ASTM E 18"
    },
    {
      title: "NMX-B-118-CANACERO",
      description: "Determinación de micro dureza en materiales ASTM E384"
    },
    {
      title: "ASTM D143",
      description: "Métodos de Ensayos Mecánicos para Maderas"
    }
  ]

  const features = [
    {
      icon: BookOpen,
      title: "Presencial",
      description: "Capacitaciones en nuestras instalaciones"
    },
    {
      icon: Users,
      title: "In Situ",
      description: "Entrenamiento en sus instalaciones"
    },
    {
      icon: Award,
      title: "En Línea",
      description: "Cursos virtuales interactivos"
    }
  ]

  return (
    <section id="certifications" className="on-inverse section-padding bg-surface-inverse">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            tone="inverse"
            eyebrow="Nuestras Capacitaciones"
            title="Presencial, in situ o en línea"
            description="Ofrecemos una variedad de cursos de capacitación con registro ante la STPS que aseguran la calidad y la competencia técnica. Estas capacitaciones proporcionan a nuestros clientes la confianza y la seguridad que necesitan."
          />
        </Reveal>

        {/* Modalidades */}
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} index={index}>
              <Icon size={32} strokeWidth={1.5} aria-hidden="true" className="text-highlight" />
              <h3 className="mt-4 text-xl font-medium text-text-inverse">{title}</h3>
              <p className="mt-2 text-base text-text-inverse-muted">{description}</p>
            </Reveal>
          ))}
        </div>

        {/* Normas */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <Reveal key={cert.title} index={index % 3}>
              <Card variant="inverse" className="h-full">
                <CardTitle variant="inverse">{cert.title}</CardTitle>
                <CardText variant="inverse" className="mt-3">
                  {cert.description}
                </CardText>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
