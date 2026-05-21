import {
  CalculatorAction,
  calculatorReducer,
  errorDisplay,
  initialCalculatorState,
  maxDisplayLength
} from '../utils/calculatorEngine'

const runActions = (actions: CalculatorAction[]) => (
  actions.reduce(calculatorReducer, initialCalculatorState)
)

const digits = (value: string): CalculatorAction[] => (
  value.split('').map((digit) => ({ type: 'digit', digit }))
)

describe('calculatorReducer', () => {
  it('sums two values', () => {
    const state = runActions([
      { type: 'digit', digit: '2' },
      { type: 'operator', operator: '+' },
      { type: 'digit', digit: '3' },
      { type: 'equals' }
    ])

    expect(state.display).toBe('5')
  })

  it('ignores digits after the display reaches nine characters', () => {
    const state = runActions(digits('1234567899'))

    expect(state.display).toHaveLength(maxDisplayLength)
    expect(state.display).toBe('123456789')
  })

  it('counts decimals and signs in the display limit', () => {
    const state = runActions([
      ...digits('1234567'),
      { type: 'decimal' },
      { type: 'digit', digit: '8' },
      { type: 'digit', digit: '9' }
    ])

    expect(state.display).toBe('1234567.8')
  })

  it('shows ERROR for negative results', () => {
    const state = runActions([
      { type: 'digit', digit: '3' },
      { type: 'operator', operator: '-' },
      { type: 'digit', digit: '5' },
      { type: 'equals' }
    ])

    expect(state.display).toBe(errorDisplay)
    expect(state.error).toBe(true)
  })

  it('supports decimals', () => {
    const state = runActions([
      { type: 'digit', digit: '1' },
      { type: 'decimal' },
      { type: 'digit', digit: '5' },
      { type: 'operator', operator: '+' },
      { type: 'digit', digit: '2' },
      { type: 'equals' }
    ])

    expect(state.display).toBe('3.5')
  })

  it('shows ERROR for division by zero', () => {
    const state = runActions([
      { type: 'digit', digit: '8' },
      { type: 'operator', operator: '/' },
      { type: 'digit', digit: '0' },
      { type: 'equals' }
    ])

    expect(state.display).toBe(errorDisplay)
  })

  it('supports modulo', () => {
    const state = runActions([
      { type: 'digit', digit: '1' },
      { type: 'digit', digit: '0' },
      { type: 'operator', operator: '%' },
      { type: 'digit', digit: '3' },
      { type: 'equals' }
    ])

    expect(state.display).toBe('1')
  })

  it('stores completed operations in history', () => {
    const state = runActions([
      { type: 'digit', digit: '2' },
      { type: 'operator', operator: '+' },
      { type: 'digit', digit: '3' },
      { type: 'equals' }
    ])

    expect(state.history).toEqual([
      {
        id: 1,
        firstOperand: '2',
        operator: '+',
        secondOperand: '3',
        result: '5'
      }
    ])
  })

  it('loads a history operation so it can run again', () => {
    const state = runActions([
      { type: 'digit', digit: '2' },
      { type: 'operator', operator: '+' },
      { type: 'digit', digit: '3' },
      { type: 'equals' },
      { type: 'loadHistory', entryId: 1 },
      { type: 'equals' }
    ])

    expect(state.display).toBe('5')
    expect(state.history).toHaveLength(2)
    expect(state.history[0]).toMatchObject({
      firstOperand: '2',
      operator: '+',
      secondOperand: '3',
      result: '5'
    })
  })

  it('toggles the input sign without exceeding the display limit', () => {
    const state = runActions([
      ...digits('12345678'),
      { type: 'toggleSign' },
      { type: 'digit', digit: '9' }
    ])

    expect(state.display).toBe('-12345678')
  })
})
