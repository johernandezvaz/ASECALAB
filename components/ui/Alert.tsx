import type { ReactNode } from 'react'
import { AlertCircle, AlertTriangle, CheckCircle, Info } from 'lucide-react'

// DESIGN.md 4.9
const variants = {
  success: { icon: CheckCircle, role: 'status', classes: 'border-success bg-success-bg text-success' },
  danger: { icon: AlertCircle, role: 'alert', classes: 'border-danger bg-danger-bg text-danger' },
  warning: { icon: AlertTriangle, role: 'status', classes: 'border-warning bg-warning-bg text-warning' },
  info: { icon: Info, role: 'status', classes: 'border-info bg-info-bg text-info' },
}

export type AlertProps = {
  variant: keyof typeof variants
  className?: string
  children: ReactNode
}

const Alert = ({ variant, className = '', children }: AlertProps) => {
  const { icon: Icon, role, classes } = variants[variant]
  return (
    <div role={role} className={`flex items-start gap-2 rounded-lg border p-4 text-base ${classes} ${className}`}>
      {/* 3px centra el icono de 20px en la primera línea de 26px */}
      <Icon size={20} aria-hidden="true" className="mt-0.75 shrink-0" />
      <div>{children}</div>
    </div>
  )
}

export default Alert
