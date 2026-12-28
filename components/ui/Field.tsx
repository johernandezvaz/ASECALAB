import { useId } from 'react'
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { AlertCircle, ChevronDown } from 'lucide-react'

// DESIGN.md 4.3. El anillo de focus es el global de globals.css.
const control =
  'block min-h-12 w-full rounded-lg border border-border-strong bg-surface px-4 py-3 text-base text-text transition-colors focus:border-primary disabled:cursor-not-allowed disabled:bg-bg-subtle disabled:opacity-50 aria-invalid:border-danger'

type BaseProps = {
  label: string
  /** Ayuda bajo el campo; si hay error, se muestra el error en su lugar. */
  hint?: ReactNode
  error?: ReactNode
  id?: string
  /** Clases del contenedor (por ejemplo, para ocupar dos columnas). */
  className?: string
}

type Reserved = keyof BaseProps | 'aria-invalid' | 'aria-describedby'

type InputProps = { as?: 'input' } & Omit<InputHTMLAttributes<HTMLInputElement>, Reserved>
type TextareaProps = { as: 'textarea' } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, Reserved>
type SelectProps = { as: 'select' } & Omit<SelectHTMLAttributes<HTMLSelectElement>, Reserved>

export type FieldProps = BaseProps & (InputProps | TextareaProps | SelectProps)

const Field = ({ label, hint, error, id, className = '', ...props }: FieldProps) => {
  const autoId = useId()
  const fieldId = id ?? autoId
  const messageId = `${fieldId}-mensaje`

  const shared = {
    id: fieldId,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error || hint ? messageId : undefined,
  }

  const renderControl = () => {
    if (props.as === 'textarea') {
      const { as: _as, ...rest } = props
      return <textarea rows={5} {...rest} {...shared} className={`${control} resize-y`} />
    }
    if (props.as === 'select') {
      const { as: _as, ...rest } = props
      return (
        <div className="relative">
          <select {...rest} {...shared} className={`${control} appearance-none pr-12`} />
          <ChevronDown
            size={20}
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-primary"
          />
        </div>
      )
    }
    const { as: _as, ...rest } = props as InputProps
    return <input {...rest} {...shared} className={control} />
  }

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={fieldId} className="text-base font-medium text-text">
        {label}
      </label>
      {renderControl()}
      {error ? (
        <p id={messageId} className="flex items-center gap-2 text-sm text-danger">
          <AlertCircle size={16} aria-hidden="true" className="shrink-0" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={messageId} className="text-sm text-text-placeholder">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

export default Field
