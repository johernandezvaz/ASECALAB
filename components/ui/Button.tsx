import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

// DESIGN.md 4.1. `primary` (rojo) solo va en el hero y en el envío del formulario.
const variants = {
  primary: 'bg-accent text-text-inverse not-disabled:hover:bg-accent-hover not-disabled:active:bg-accent-active',
  secondary: 'bg-primary text-text-inverse not-disabled:hover:bg-primary-hover',
  outline: 'border border-primary text-primary not-disabled:hover:bg-primary-subtle',
  inverse: 'bg-surface text-primary not-disabled:hover:bg-primary-subtle',
}

const sizes = {
  md: 'min-h-12 px-6 py-3 text-base',
  lg: 'min-h-15 px-8 py-4 text-lg',
}

type BaseProps = {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  icon?: LucideIcon
  className?: string
  children: ReactNode
}

type LinkProps = BaseProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps | 'href'>

type ActionProps = BaseProps & {
  href?: undefined
  /** Pásalo siempre (true o false) si el botón puede cargar: así reserva el ancho de "Enviando...". */
  loading?: boolean
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps>

export type ButtonProps = LinkProps | ActionProps

const Button = ({ variant = 'primary', size = 'md', icon: Icon, className = '', children, ...props }: ButtonProps) => {
  const classes = `inline-flex items-center justify-center rounded-full text-center font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`

  const content = (
    <>
      {Icon && <Icon size={20} aria-hidden="true" className="shrink-0" />}
      {children}
    </>
  )

  if (props.href !== undefined) {
    const { target, rel, ...rest } = props as LinkProps
    const newTab = target === '_blank'
    return (
      <a {...rest} target={target} rel={rel ?? (newTab ? 'noopener noreferrer' : undefined)} className={classes}>
        <span className="inline-flex items-center justify-center gap-2">{content}</span>
        {newTab && <span className="sr-only"> (se abre en otra pestaña)</span>}
      </a>
    )
  }

  const { loading, disabled, type = 'button', ...rest } = props as ActionProps
  return (
    <button {...rest} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={classes}>
      {/* Ambos contenidos comparten celda para que el ancho no cambie al cargar. */}
      <span className="inline-grid">
        <span className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 ${loading ? 'invisible' : ''}`}>
          {content}
        </span>
        {loading !== undefined && (
          <span className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 ${loading ? '' : 'invisible'}`}>
            <span
              aria-hidden="true"
              className="size-5 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
            />
            Enviando...
          </span>
        )}
      </span>
    </button>
  )
}

export default Button
