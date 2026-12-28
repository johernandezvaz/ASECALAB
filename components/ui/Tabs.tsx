'use client'

import { useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'

export type TabItem = {
  /** Único en la página: forma los `id` de la pestaña y de su panel. */
  id: string
  label: string
  content: ReactNode
  /** Clases del panel: fondo, padding y layout. */
  panelClassName?: string
}

type TabsProps = {
  /** Nombre accesible del grupo de pestañas. */
  label: string
  items: TabItem[]
  className?: string
}

// DESIGN.md 4.12. Los paneles inactivos quedan en el HTML con `hidden`, para que los buscadores los lean.
const Tabs = ({ label, items, className = '' }: TabsProps) => {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const targets: Record<string, number> = {
      ArrowRight: (index + 1) % items.length,
      ArrowLeft: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1
    }
    const next = targets[event.key]
    // Con modificadores son atajos del navegador (Alt + flecha: atrás)
    if (next === undefined || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className={className}>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
        {items.map((item, index) => {
          const selected = index === active
          return (
            <button
              key={item.id}
              ref={(element) => { tabRefs.current[index] = element }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-controls={`panel-${item.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-base font-medium transition-colors ${
                selected
                  ? 'border-primary bg-primary text-text-inverse'
                  : 'border-border-strong bg-surface text-primary hover:bg-primary-subtle'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          tabIndex={0}
          hidden={index !== active}
          className={`mt-6 ${item.panelClassName ?? ''}`}
        >
          {item.content}
        </div>
      ))}
    </div>
  )
}

export default Tabs
