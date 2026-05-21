type DisplayProps = {
  value: string
  hasError?: boolean
}

export const Display = ({ value, hasError = false }: DisplayProps) => (
  <output
    className={`calculator-display${hasError ? ' calculator-display--error' : ''}`}
    aria-live="polite"
    aria-label="Pantalla de la calculadora"
  >
    {value}
  </output>
)
