import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

// DESIGN.md 4.4
const variants = {
  default: {
    card: 'rounded-3xl border border-border bg-surface p-6',
    title: 'text-xl text-primary',
    text: 'text-base text-text-muted',
  },
  feature: {
    card: 'rounded-3xl border border-border bg-surface p-8',
    title: 'text-2xl text-primary',
    text: 'text-base text-text-muted',
  },
  form: {
    card: 'rounded-4xl border border-border bg-surface p-6 shadow-raised md:p-12',
    title: 'text-xl text-primary',
    text: 'text-base text-text-muted',
  },
  inverse: {
    card: 'rounded-2xl bg-surface-inverse-raised p-6',
    title: 'text-lg text-highlight',
    text: 'text-sm text-text-inverse-muted',
  },
  panel: {
    card: 'on-inverse rounded-4xl bg-surface-inverse p-6 lg:p-16',
    title: 'text-2xl text-text-inverse',
    text: 'text-base text-text-inverse-muted',
  },
}

export type CardVariant = keyof typeof variants

type PolymorphicProps<T extends ElementType> = {
  /** Etiqueta HTML. Con `as="a"` la card es clicable y tiene hover. */
  as?: T
  variant?: CardVariant
  className?: string
  children?: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'variant' | 'className' | 'children'>

const Card = <T extends ElementType = 'div'>({ as, variant = 'default', className = '', ...rest }: PolymorphicProps<T>) => {
  const Tag: ElementType = as ?? 'div'
  const clickable = Tag === 'a' ? 'block transition-colors hover:border-primary' : ''
  return <Tag {...rest} className={`${variants[variant].card} ${clickable} ${className}`} />
}

/** Usa la misma `variant` que la card. Elige `as` según el orden de encabezados. */
export const CardTitle = <T extends ElementType = 'h3'>({ as, variant = 'default', className = '', ...rest }: PolymorphicProps<T>) => {
  const Tag: ElementType = as ?? 'h3'
  return <Tag {...rest} className={`font-medium ${variants[variant].title} ${className}`} />
}

export const CardText = <T extends ElementType = 'p'>({ as, variant = 'default', className = '', ...rest }: PolymorphicProps<T>) => {
  const Tag: ElementType = as ?? 'p'
  return <Tag {...rest} className={`${variants[variant].text} ${className}`} />
}

export default Card
