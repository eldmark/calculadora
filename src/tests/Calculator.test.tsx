import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Calculator } from '../components/Calculator'

describe('Calculator', () => {
  it('runs a complete multiplication flow from the UI', async () => {
    const user = userEvent.setup()

    render(<Calculator />)

    await user.click(screen.getByRole('button', { name: '7' }))
    await user.click(screen.getByRole('button', { name: 'Multiplicar' }))
    await user.click(screen.getByRole('button', { name: '6' }))
    await user.click(screen.getByRole('button', { name: 'Igual' }))

    expect(screen.getByLabelText('Pantalla de la calculadora').textContent).toBe('42')

    await user.click(screen.getByRole('button', { name: 'Cargar operacion 7 * 6 = 42' }))

    expect(screen.getByLabelText('Pantalla de la calculadora').textContent).toBe('6')

    await user.click(screen.getByRole('button', { name: 'Igual' }))

    expect(screen.getByLabelText('Pantalla de la calculadora').textContent).toBe('42')
    expect(screen.getAllByRole('button', { name: 'Cargar operacion 7 * 6 = 42' })).toHaveLength(2)
  })

  it('clears an error and accepts the next number', async () => {
    const user = userEvent.setup()

    render(<Calculator />)

    await user.click(screen.getByRole('button', { name: '3' }))
    await user.click(screen.getByRole('button', { name: 'Restar' }))
    await user.click(screen.getByRole('button', { name: '5' }))
    await user.click(screen.getByRole('button', { name: 'Igual' }))
    await user.click(screen.getByRole('button', { name: '9' }))

    expect(screen.getByLabelText('Pantalla de la calculadora').textContent).toBe('9')
  })
})
