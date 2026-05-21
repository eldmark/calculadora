import type { Meta, StoryObj } from '@storybook/react-vite'
import { Keyboard } from '../components/Keyboard'

const meta = {
  title: 'Calculadora/Keyboard',
  component: Keyboard,
  parameters: {
    layout: 'centered'
  },
  args: {
    onDigit: () => undefined,
    onDecimal: () => undefined,
    onOperator: () => undefined,
    onEquals: () => undefined,
    onToggleSign: () => undefined,
    onClear: () => undefined,
    onBackspace: () => undefined
  }
} satisfies Meta<typeof Keyboard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
