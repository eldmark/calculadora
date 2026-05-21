import type { Meta, StoryObj } from '@storybook/react-vite'
import { Display } from '../components/Display'

const meta = {
  title: 'Calculadora/Display',
  component: Display,
  parameters: {
    layout: 'centered'
  },
  args: {
    value: '12345.67'
  }
} satisfies Meta<typeof Display>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Error: Story = {
  args: {
    value: 'ERROR',
    hasError: true
  }
}
