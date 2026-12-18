import type { CourseDto } from '../../../api/timetable'
import { formatTime } from '../../../utils/dates'
import { cx } from '../../../utils/cx'
import { Text } from '../../elements/'
import { quarterOf } from "./grid"
import './CourseSlot.scss'

export interface CourseSlotProps {
    course: CourseDto
    label: string
    onSelect?: (course: CourseDto) => void
}

export function CourseSlot({ course, label, onSelect }: CourseSlotProps) {
    const top = quarterOf(course.start)
    const span = quarterOf(course.end) - top
    const text = `${label} — ${formatTime(course.start)} à ${formatTime(course.end)}`
    return (
        <button
            role="row"
            type="button"
            className={cx('course', `course--top-${top}`, `course--span-${span}`, course.past && 'course--past')}
            onClick={() => onSelect?.(course)}
            aria-label={text}
            title={text}
        >
            <strong>{course.subjectName}</strong>
            <Text size="small">{label}</Text>
        </button>
    )
}