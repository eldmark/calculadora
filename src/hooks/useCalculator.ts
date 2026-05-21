import { useReducer } from 'react'
import {
  CalculatorAction,
  Operator,
  calculatorReducer,
  initialCalculatorState
} from '../utils/calculatorEngine'

export const useCalculator = () => {
  const [state, dispatch] = useReducer(calculatorReducer, initialCalculatorState)

  const pressDigit = (digit: string) => dispatch({ type: 'digit', digit })
  const pressDecimal = () => dispatch({ type: 'decimal' })
  const pressOperator = (operator: Operator) => dispatch({ type: 'operator', operator })
  const pressEquals = () => dispatch({ type: 'equals' })
  const toggleSign = () => dispatch({ type: 'toggleSign' })
  const clear = () => dispatch({ type: 'clear' })
  const backspace = () => dispatch({ type: 'backspace' })
  const loadHistory = (entryId: number) => dispatch({ type: 'loadHistory', entryId })

  const handleAction = (action: CalculatorAction) => dispatch(action)

  return {
    display: state.display,
    error: state.error,
    history: state.history,
    operator: state.operator,
    waitingForOperand: state.waitingForOperand,
    pressDigit,
    pressDecimal,
    pressOperator,
    pressEquals,
    toggleSign,
    clear,
    backspace,
    loadHistory,
    handleAction
  }
}
