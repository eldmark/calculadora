export type Operator = '+' | '-' | '*' | '/' | '%'

export type OperationHistoryEntry = {
  id: number
  firstOperand: string
  operator: Operator
  secondOperand: string
  result: string
}

export type CalculatorState = {
  display: string
  firstOperand: number | null
  operator: Operator | null
  waitingForOperand: boolean
  error: boolean
  history: OperationHistoryEntry[]
  nextHistoryId: number
}

export type CalculatorAction =
  | { type: 'digit'; digit: string }
  | { type: 'decimal' }
  | { type: 'operator'; operator: Operator }
  | { type: 'equals' }
  | { type: 'toggleSign' }
  | { type: 'clear' }
  | { type: 'backspace' }
  | { type: 'loadHistory'; entryId: number }

export const maxDisplayLength = 9
export const errorDisplay = 'ERROR'

export const initialCalculatorState: CalculatorState = {
  display: '0',
  firstOperand: null,
  operator: null,
  waitingForOperand: false,
  error: false,
  history: [],
  nextHistoryId: 1
}

const trimDecimal = (value: string) => value.replace(/\.?0+$/, '')

export const formatResult = (result: number) => {
  if (!Number.isFinite(result) || result < 0 || result > 999999999) {
    return null
  }

  if (Object.is(result, -0)) {
    return '0'
  }

  const integerResult = Number.isInteger(result)

  if (integerResult) {
    const text = String(result)
    return text.length <= maxDisplayLength ? text : null
  }

  for (let digits = 8; digits >= 0; digits -= 1) {
    const text = trimDecimal(result.toFixed(digits))

    if (text.length <= maxDisplayLength) {
      return text
    }
  }

  for (let precision = 8; precision >= 1; precision -= 1) {
    const text = Number(result.toPrecision(precision)).toString()

    if (text.length <= maxDisplayLength) {
      return text
    }
  }

  return null
}

const calculate = (firstOperand: number, secondOperand: number, operator: Operator) => {
  switch (operator) {
    case '+':
      return firstOperand + secondOperand
    case '-':
      return firstOperand - secondOperand
    case '*':
      return firstOperand * secondOperand
    case '/':
      return secondOperand === 0 ? Number.NaN : firstOperand / secondOperand
    case '%':
      return secondOperand === 0 ? Number.NaN : firstOperand % secondOperand
  }
}

const toErrorState = (state: CalculatorState): CalculatorState => ({
  ...state,
  display: errorDisplay,
  firstOperand: null,
  operator: null,
  waitingForOperand: true,
  error: true
})

const readDisplay = (display: string) => Number(display)

const commitOperation = (state: CalculatorState) => {
  if (state.firstOperand === null || state.operator === null) {
    return state
  }

  const result = calculate(state.firstOperand, readDisplay(state.display), state.operator)
  const display = formatResult(result)

  if (display === null) {
    return toErrorState(state)
  }

  return {
    ...state,
    display,
    firstOperand: result,
    waitingForOperand: true
  }
}

const appendDigit = (state: CalculatorState, digit: string) => {
  if (state.error) {
    return {
      ...initialCalculatorState,
      display: digit
    }
  }

  if (state.waitingForOperand) {
    return {
      ...state,
      display: digit,
      waitingForOperand: false
    }
  }

  if (state.display === '0') {
    return {
      ...state,
      display: digit
    }
  }

  if (state.display.length >= maxDisplayLength) {
    return state
  }

  return {
    ...state,
    display: `${state.display}${digit}`
  }
}

const appendDecimal = (state: CalculatorState) => {
  if (state.error) {
    return {
      ...initialCalculatorState,
      display: '0.'
    }
  }

  if (state.waitingForOperand) {
    return {
      ...state,
      display: '0.',
      waitingForOperand: false
    }
  }

  if (state.display.includes('.') || state.display.length >= maxDisplayLength) {
    return state
  }

  return {
    ...state,
    display: `${state.display}.`
  }
}

const selectOperator = (state: CalculatorState, operator: Operator) => {
  if (state.error) {
    return state
  }

  if (state.firstOperand === null) {
    return {
      ...state,
      firstOperand: readDisplay(state.display),
      operator,
      waitingForOperand: true
    }
  }

  if (state.operator === null || state.waitingForOperand) {
    return {
      ...state,
      operator,
      waitingForOperand: true
    }
  }

  const committedState = commitOperation(state)

  if (committedState.error) {
    return committedState
  }

  return {
    ...committedState,
    operator,
    waitingForOperand: true
  }
}

const resolveEquals = (state: CalculatorState) => {
  if (state.error || state.operator === null || state.firstOperand === null) {
    return state
  }

  const firstOperand = state.firstOperand
  const operator = state.operator
  const secondOperand = state.display
  const committedState = commitOperation(state)

  if (committedState.error) {
    return committedState
  }

  const historyEntry: OperationHistoryEntry = {
    id: state.nextHistoryId,
    firstOperand: String(firstOperand),
    operator,
    secondOperand,
    result: committedState.display
  }

  return {
    ...committedState,
    firstOperand: null,
    operator: null,
    waitingForOperand: true,
    history: [historyEntry, ...state.history].slice(0, 12),
    nextHistoryId: state.nextHistoryId + 1
  }
}

const toggleSign = (state: CalculatorState) => {
  if (state.error || state.display === '0') {
    return state
  }

  if (state.display.startsWith('-')) {
    return {
      ...state,
      display: state.display.slice(1)
    }
  }

  if (state.display.length >= maxDisplayLength) {
    return state
  }

  return {
    ...state,
    display: `-${state.display}`
  }
}

const backspace = (state: CalculatorState) => {
  if (state.error || state.waitingForOperand || state.display.length === 1) {
    return {
      ...initialCalculatorState,
      history: state.history,
      nextHistoryId: state.nextHistoryId
    }
  }

  if (state.display.length === 2 && state.display.startsWith('-')) {
    return {
      ...state,
      display: '0'
    }
  }

  return {
    ...state,
    display: state.display.slice(0, -1)
  }
}

const loadHistory = (state: CalculatorState, entryId: number) => {
  const entry = state.history.find((historyEntry) => historyEntry.id === entryId)

  if (!entry) {
    return state
  }

  return {
    ...state,
    display: entry.secondOperand,
    firstOperand: Number(entry.firstOperand),
    operator: entry.operator,
    waitingForOperand: false,
    error: false
  }
}

export const calculatorReducer = (
  state: CalculatorState,
  action: CalculatorAction
): CalculatorState => {
  switch (action.type) {
    case 'digit':
      return appendDigit(state, action.digit)
    case 'decimal':
      return appendDecimal(state)
    case 'operator':
      return selectOperator(state, action.operator)
    case 'equals':
      return resolveEquals(state)
    case 'toggleSign':
      return toggleSign(state)
    case 'clear':
      return {
        ...initialCalculatorState,
        history: state.history,
        nextHistoryId: state.nextHistoryId
      }
    case 'backspace':
      return backspace(state)
    case 'loadHistory':
      return loadHistory(state, action.entryId)
  }
}
