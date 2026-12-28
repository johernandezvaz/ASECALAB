import { Facebook } from 'lucide-react'
import Image from 'next/image'
import { facebookUrl } from '../lib/site'
import Reveal from './Reveal'
import IconButton from './ui/IconButton'

const quickLinks = [
  { name: 'Inicio', href: '#' },
  { name: 'Misión, Visión, Valores', href: '#values' },
  { name: 'Servicios', href: '#services' },
  { name: 'Capacitaciones', href: '#certifications' },
  { name: 'Contáctanos', href: '#contact' },
]

const linkClasses =
  'inline-flex min-h-11 min-w-11 items-center transition-colors hover:text-text-inverse hover:underline'

const Footer = () => {
  return (
    <footer className="on-inverse bg-surface-inverse text-base text-text-inverse-muted">
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
            {/* Empresa */}
            <Reveal>
              {/* El azul del logo se pierde sobre primary: va en un círculo blanco */}
              <div className="inline-flex rounded-full bg-surface p-2">
                <Image src="/assets/ASE-CA LAB-02.png" alt="ASE-CA LAB Logo" width={80} height={80} className="h-16 w-auto" />
              </div>
              <p className="mt-6">
                Si estás interesado en realizar tus pruebas mecánicas o capacitarte, ponte en contacto con nosotros.
              </p>
              <IconButton
                href={facebookUrl}
                target="_blank"
                icon={Facebook}
                label="Facebook"
                variant="inverse"
                className="mt-6"
              />
            </Reveal>

            {/* Navegación */}
            <Reveal index={1}>
              <h3 className="text-xl font-medium text-text-inverse">Navegación Rápida</h3>
              <ul className="mt-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className={linkClasses}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Información */}
            <Reveal index={2}>
              <h3 className="text-xl font-medium text-text-inverse">Información de Contacto</h3>
              <p className="mt-6">
                Laboratorio especializado en pruebas mecánicas, metalografía y microscopía óptica.
              </p>
              <p className="mt-4">
                Servicios de asesoría y capacitación con estándares nacionales e internacionales.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Crédito */}
      <div className="border-t border-border-inverse">
        <div className="container-custom py-4 text-center">
          <p className="text-sm">
            Creado por{' '}
            <a
              href="https://motifstudio.com.mx/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClasses} text-highlight`}
            >
              Motif Studio
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
