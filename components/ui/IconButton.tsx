import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'

// DESIGN.md 4.2
const variants = {
  /** Menú del navbar */
  ghost: 'text-primary not-disabled:hover:bg-primary-subtle',
  /** Controles del carrusel */
  outline: 'border border-border-strong bg-surface text-primary not-disabled:hover:bg-primary-subtle',
  /** Facebook en el footer */
  inverse: 'bg-surface-inverse-raised text-text-inverse not-disabled:hover:bg-accent',
}

type BaseProps = {
  icon: LucideIcon
  /** Nombre accesible; obligatorio porque el botón no tiene texto. */
  label: string
  variant?: keyof typeof variants
  className?: string
}

type Reserved = keyof BaseProps | 'children' | 'aria-label'

type LinkProps = BaseProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, Reserved | 'href'>
type ActionProps = BaseProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, Reserved>

export type IconButtonProps = LinkProps | ActionProps

const IconButton = ({ icon: Icon, label, variant = 'ghost', className = '', ...props }: IconButtonProps) => {
  const classes = `inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`
  const icon = <Icon size={24} aria-hidden="true" />

  if (props.href !== undefined) {
    const { target, rel, ...rest } = props as Omit<LinkProps, keyof BaseProps>
    const newTab = target === '_blank'
    return (
      <a
        {...rest}
        target={target}
        rel={rel ?? (newTab ? 'noopener noreferrer' : undefined)}
        aria-label={newTab ? `${label} (se abre en otra pestaña)` : label}
        className={classes}
      >
        {icon}
      </a>
    )
  }

  const { type = 'button', ...rest } = props as Omit<ActionProps, keyof BaseProps>
  return (
    <button {...rest} type={type} aria-label={label} className={classes}>
      {icon}
    </button>
  )
}

export default IconButton
