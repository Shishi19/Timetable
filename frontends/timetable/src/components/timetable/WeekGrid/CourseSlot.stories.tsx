import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { COURSES } from '../fixtures'
import { CourseSlot } from './CourseSlot'

const meta = {
    title: 'Timetable/CourseSlot',
    component: CourseSlot,
    decorators: [(Story) => <div style={{ position: 'relative', width: 140, height: 576, background: '#f6f7fb' }}><Story /></div>],
    args: { course: COURSES[1], label: 'Prof. Leroy · Salle 201', onSelect: fn() },
} satisfies Meta<typeof CourseSlot>

export default meta
type Story = StoryObj<typeof meta>

export const Upcoming: Story = {}

export const Past: Story = { args: { course: COURSES[0] } }

export const Short: Story = { args: { course: COURSES[3] } }

export const Long: Story = { args: { course: COURSES[4] } }