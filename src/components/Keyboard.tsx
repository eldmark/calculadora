import { Button } from './Button'
import type { Operator } from '../utils/calculatorEngine'
import { playPianoNote } from '../sounds/piano/notes'

type KeyboardProps = {
  onDigit: (digit: string) => void
  onDecimal: () => void
  onOperator: (operator: Operator) => void
  onEquals: () => void
  onToggleSign: () => void
  onClear: () => void
  onBackspace: () => void
}

const digitButtons = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0']

export const Keyboard = ({
  onDigit,
  onDecimal,
  onOperator,
  onEquals,
  onToggleSign,
  onClear,
  onBackspace
}: KeyboardProps) => {
  const pressDigit = (digit: string) => {
    playPianoNote(digit)
    onDigit(digit)
  }

  return (
    <div className="calculator-keyboard" aria-label="Teclado de la calculadora">
      <Button tone="utility" onClick={onClear}>C</Button>
      <Button tone="utility" ariaLabel="Cambiar signo" onClick={onToggleSign}>+/-</Button>
      <Button tone="utility" ariaLabel="Borrar ultimo digito" onClick={onBackspace}>DEL</Button>
      <Button tone="operator" ariaLabel="Dividir" onClick={() => onOperator('/')}>/</Button>

      {digitButtons.slice(0, 3).map((digit) => (
        <Button key={digit} onClick={() => pressDigit(digit)}>{digit}</Button>
      ))}
      <Button tone="operator" ariaLabel="Multiplicar" onClick={() => onOperator('*')}>*</Button>

      {digitButtons.slice(3, 6).map((digit) => (
        <Button key={digit} onClick={() => pressDigit(digit)}>{digit}</Button>
      ))}
      <Button tone="operator" ariaLabel="Restar" onClick={() => onOperator('-')}>-</Button>

      {digitButtons.slice(6, 9).map((digit) => (
        <Button key={digit} onClick={() => pressDigit(digit)}>{digit}</Button>
      ))}
      <Button tone="operator" ariaLabel="Sumar" onClick={() => onOperator('+')}>+</Button>

      <Button tone="operator" ariaLabel="Modulo" onClick={() => onOperator('%')}>%</Button>
      <Button onClick={() => pressDigit('0')}>0</Button>
      <Button ariaLabel="Punto decimal" onClick={onDecimal}>.</Button>
      <Button tone="equal" ariaLabel="Igual" onClick={onEquals}>=</Button>
    </div>
  )
}
