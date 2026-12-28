import Reveal from './Reveal'
import Button from './ui/Button'
import Card, { CardText } from './ui/Card'
import PhotoFrame from './ui/PhotoFrame'
import SectionHeading from './ui/SectionHeading'

const Announcements = () => {
  return (
    <section id="announcements" className="section-padding bg-bg">
      <div className="container-custom">
        <Reveal>
          <SectionHeading eyebrow="Últimas Noticias" title="Anuncio Destacado" />
        </Reveal>

        <Reveal>
          <Card variant="panel" className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <PhotoFrame
                kind="graphic"
                src="/assets/anuncio_ase_ca_lab.png"
                alt="Anuncio ASE-CA LAB. Laboratorio de Pruebas Mecánicas, Asesoría y Capacitación. ¿Necesitas comprobar la calidad de tus cajas de cartón? ¡Nosotros te apoyamos! Ensayo ECT, ensayo BCT, ensayo FCT, caída libre, resistencia total, determinación de apilamiento, ensayo de tracción, sencillo, doble o triple corrugado y mucho más. Visítanos en: www.asecalab.com.mx. Mientras tú produces, nosotros vamos por tus muestras. Recolección de muestras dentro de la ciudad de Chihuahua."
                width={1200}
                height={630}
                radius="rounded-lg md:rounded-2xl"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>

            <div className="lg:col-span-5">
              <CardText variant="panel">
                Mantente al tanto de nuestras novedades, eventos y actualizaciones. ¡Entérate de lo último que estamos haciendo!
              </CardText>
              <Button
                href="https://www.facebook.com/profile.php?id=100068220014623"
                target="_blank"
                variant="inverse"
                className="mt-6"
              >
                Ve la última publicación en Facebook
              </Button>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default Announcements
