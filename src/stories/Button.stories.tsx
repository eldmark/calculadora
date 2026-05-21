import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../components/Button'

const meta = {
  title: 'Calculadora/Button',
  component: Button,
  parameters: {
    layout: 'centered'
  },
  args: {
    children: '7',
    onClick: () => undefined
  }
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Number: Story = {}

export const Operator: Story = {
  args: {
    children: '+',
    tone: 'operator'
  }
}

export const Equal: Story = {
  args: {
    children: '=',
    tone: 'equal'
  }
}
