import type { ReactNode } from 'react'

type ButtonTone = 'number' | 'operator' | 'utility' | 'equal'

type ButtonProps = {
  children: ReactNode
  ariaLabel?: string
  tone?: ButtonTone
  wide?: boolean
  onClick: () => void
}

export const Button = ({
  children,
  ariaLabel,
  tone = 'number',
  wide = false,
  onClick
}: ButtonProps) => (
  <button
    className={`calculator-button calculator-button--${tone}${wide ? ' calculator-button--wide' : ''}`}
    type="button"
    aria-label={ariaLabel}
    onClick={onClick}
  >
    {children}
  </button>
)
