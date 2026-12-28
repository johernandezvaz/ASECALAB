import { Play } from 'lucide-react'
import Reveal from './Reveal'
import Button from './ui/Button'
import Card, { CardText, CardTitle } from './ui/Card'
import PhotoFrame from './ui/PhotoFrame'
import SectionHeading from './ui/SectionHeading'

const About = () => {
  return (
    <section className="section-padding bg-bg-subtle">
      <div className="container-custom">
        <Reveal>
          <SectionHeading eyebrow="¿Qué hay de nuevo en ASE-CA LAB?" title="Videoclip" />
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <PhotoFrame
              kind="graphic"
              src="/assets/backgound-update.png"
              alt="Logotipo de ASE-CA LAB sobre un fondo claro con líneas onduladas rojas y azules"
              width={1400}
              height={1400}
              sizes="(min-width: 1280px) 584px, (min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>

          <Reveal index={1}>
            <Card>
              <CardTitle>Ensayo de Ponch Test</CardTitle>
              <CardText className="mt-6">
                Consiste en verificar el apriete de las terminales (conectores) de cualquier tipo de cable, con la finalidad de asegurar que dicho cable no se safara durante su conexión. Debido a un mal ajuste en longitud, vibración o cualquier otro detalle de instalación del cable.
              </CardText>
            </Card>
            <Button
              href="https://www.facebook.com/share/r/nXfhz7iwsBe5MyyB/"
              target="_blank"
              variant="secondary"
              icon={Play}
              className="mt-6"
            >
              Ver Video
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
