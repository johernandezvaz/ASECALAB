import type { ReactNode } from 'react'

// DESIGN.md 4.6
const tones = {
  light: {
    eyebrow: 'text-accent',
    title: 'text-primary',
    description: 'font-light text-text-muted',
  },
  inverse: {
    eyebrow: 'text-highlight',
    title: 'text-text-inverse',
    description: 'font-normal text-text-inverse-muted',
  },
}

export type SectionHeadingProps = {
  title: ReactNode
  /** Antetítulo. Es un párrafo, no un encabezado. */
  eyebrow?: ReactNode
  description?: ReactNode
  /** `inverse` cuando va sobre azul. */
  tone?: keyof typeof tones
  /** `id` del h2, para `aria-labelledby` en la sección. */
  titleId?: string
  className?: string
}

const SectionHeading = ({ title, eyebrow, description, tone = 'light', titleId, className = '' }: SectionHeadingProps) => {
  const styles = tones[tone]
  return (
    <div className={`mb-16 ${className}`}>
      {eyebrow && <p className={`mb-4 text-sm font-semibold ${styles.eyebrow}`}>{eyebrow}</p>}
      <h2 id={titleId} className={`text-balance text-4xl font-medium md:text-5xl ${styles.title}`}>
        {title}
      </h2>
      {description && <p className={`mt-6 max-w-3xl text-xl md:text-2xl ${styles.description}`}>{description}</p>}
    </div>
  )
}

export default SectionHeading
