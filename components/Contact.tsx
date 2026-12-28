'use client'

import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FocusEvent, FormEvent } from 'react'
import { send } from '@emailjs/browser'
import { Send } from 'lucide-react'
import Reveal from './Reveal'
import Alert from './ui/Alert'
import Button from './ui/Button'
import Card from './ui/Card'
import Field from './ui/Field'
import SectionHeading from './ui/SectionHeading'

const emptyForm = {
  name: '',
  email: '',
  number: '',
  city: '',
  message: ''
}

type FormData = typeof emptyForm
type FieldName = keyof FormData
type Errors = Partial<Record<FieldName, string>>

const fieldNames = Object.keys(emptyForm) as FieldName[]

const requiredMessages: Record<FieldName, string> = {
  name: 'Escribe tu nombre completo.',
  email: 'Escribe tu correo electrónico.',
  number: 'Escribe tu número de contacto.',
  city: 'Escribe tu ciudad.',
  message: 'Escribe tu mensaje.'
}

const validate = (name: FieldName, value: string): string | undefined => {
  if (!value.trim()) return requiredMessages[name]
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
    return 'Escribe un correo válido, como nombre@empresa.com.'
  }
  if (name === 'number' && value.replace(/\D/g, '').length < 10) {
    return 'Escribe un número de al menos 10 dígitos.'
  }
}

const Contact = () => {
  const [formData, setFormData] = useState<FormData>(emptyForm)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const submitRef = useRef<HTMLButtonElement>(null)

  // El botón pierde el foco al deshabilitarse durante el envío: se le devuelve al terminar
  useEffect(() => {
    if ((status === 'success' || status === 'error') && document.activeElement === document.body) {
      submitRef.current?.focus({ preventScroll: true })
    }
  }, [status])

  type FieldElement = HTMLInputElement | HTMLTextAreaElement

  const handleChange = (e: ChangeEvent<FieldElement>) => {
    const name = e.target.name as FieldName
    const { value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Un error visible se corrige mientras se escribe; los nuevos esperan a salir del campo
    setErrors((prev) => (prev[name] ? { ...prev, [name]: validate(name, value) } : prev))
  }

  const handleBlur = (e: FocusEvent<FieldElement>) => {
    const name = e.target.name as FieldName
    const { value } = e.target
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'loading') return

    const newErrors: Errors = {}
    fieldNames.forEach((name) => {
      const error = validate(name, formData[name])
      if (error) newErrors[name] = error
    })
    setErrors(newErrors)

    const firstInvalid = fieldNames.find((name) => newErrors[name])
    if (firstInvalid) {
      setStatus('idle')
      const field = e.currentTarget.elements.namedItem(firstInvalid) as FieldElement
      field.focus()
      return
    }

    setStatus('loading')
    try {
      await send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        formData,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY }
      )
      setStatus('success')
      setFormData(emptyForm)
    } catch (error) {
      console.error('Error sending email:', error)
      setStatus('error')
    }
  }

  const fieldProps = (name: FieldName) => ({
    name,
    value: formData[name],
    error: errors[name],
    onChange: handleChange,
    onBlur: handleBlur,
    required: true
  })

  return (
    <section id="contact" className="section-padding bg-bg-subtle">
      <div className="container-custom grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Contacto"
            title="Contáctanos"
            description="Si estás interesado en realizar tus pruebas mecánicas o capacitarte, ponte en contacto con nosotros."
            className="lg:mb-0!"
          />
        </Reveal>

        <Reveal index={1} className="w-full max-w-2xl">
          <Card as="form" variant="form" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
              <Field label="Nombre Completo" type="text" autoComplete="name" {...fieldProps('name')} />
              <Field label="Correo Electrónico" type="email" autoComplete="email" {...fieldProps('email')} />
              <Field label="Número de contacto" type="tel" autoComplete="tel" {...fieldProps('number')} />
              <Field label="Ciudad" type="text" autoComplete="address-level2" {...fieldProps('city')} />
              <Field as="textarea" label="Mensaje" className="md:col-span-2" {...fieldProps('message')} />
            </div>

            <Button ref={submitRef} type="submit" icon={Send} loading={status === 'loading'} className="mt-6 w-full md:w-auto">
              Enviar Mensaje
            </Button>

            {status === 'success' && (
              <Alert variant="success" className="mt-6">
                ¡Gracias! Hemos recibido tu mensaje.
              </Alert>
            )}
            {status === 'error' && (
              <Alert variant="danger" className="mt-6">
                No pudimos enviar tu mensaje. Intenta de nuevo.
              </Alert>
            )}
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
