import type { Preview } from '@storybook/react-vite'
import '../src/styles/main.scss'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
  },
}

export default preview