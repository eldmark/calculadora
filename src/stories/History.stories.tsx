import type { Meta, StoryObj } from '@storybook/react-vite'
import { History } from '../components/History'

const meta = {
  title: 'Calculadora/History',
  component: History,
  parameters: {
    layout: 'centered'
  },
  args: {
    entries: [
      {
        id: 2,
        firstOperand: '12',
        operator: '+',
        secondOperand: '8',
        result: '20'
      },
      {
        id: 1,
        firstOperand: '7',
        operator: '*',
        secondOperand: '6',
        result: '42'
      }
    ],
    onSelect: () => undefined
  }
} satisfies Meta<typeof History>

export default meta

type Story = StoryObj<typeof meta>

export const WithEntries: Story = {}

export const Empty: Story = {
  args: {
    entries: []
  }
}
