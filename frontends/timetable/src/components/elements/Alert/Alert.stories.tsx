import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from './Alert'

const meta = {
    title: 'UI/Alert',
    component: Alert,
    args: { tone: 'error', children: 'Email ou mot de passe incorrect' },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const ErrorTone: Story = {}

export const Success: Story = { args: { tone: 'success', children: 'Cours correctement placé.' } }

export const Info: Story = { args: { tone: 'info', children: 'Les données sont enregistrés sur le serveur.' } }

export const Warning: Story = { args: { tone: 'warning', children: 'Il reste 6h de cours à placer.' } }