import { Display } from './Display'
import { History } from './History'
import { Keyboard } from './Keyboard'
import { useCalculator } from '../hooks/useCalculator'

export const Calculator = () => {
  const calculator = useCalculator()

  return (
    <main className="calculator-shell">
      <div className="calculator-layout">
        <section className="calculator" aria-label="Calculadora con sonidos de piano">
          <div className="calculator-header">
            <span>Calculadora Piano</span>
            <span>React + Bun</span>
          </div>
          <Display value={calculator.display} hasError={calculator.error} />
          <Keyboard
            onDigit={calculator.pressDigit}
            onDecimal={calculator.pressDecimal}
            onOperator={calculator.pressOperator}
            onEquals={calculator.pressEquals}
            onToggleSign={calculator.toggleSign}
            onClear={calculator.clear}
            onBackspace={calculator.backspace}
          />
        </section>
        <History entries={calculator.history} onSelect={calculator.loadHistory} />
      </div>
    </main>
  )
}
