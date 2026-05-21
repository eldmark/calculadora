import type { Meta, StoryObj } from '@storybook/react-vite'
import { Calculator } from '../components/Calculator'

const meta = {
  title: 'Calculadora/Calculator',
  component: Calculator,
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof Calculator>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
