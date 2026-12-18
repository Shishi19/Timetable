import type { CourseDto } from '../../../api/timetable'
import { mondayOf } from '../../../utils/dates'
import { CourseSlot } from './CourseSlot'
import { FIRST_HOUR, LAST_HOUR } from './grid'
import './WeekGrid.scss'

export interface WeekGridProps {
    week: string
    courses: CourseDto[]
    label: (course: CourseDto) => string
    onSelect?: (course: CourseDto) => void
}

export function WeekGrid({ week, courses, label, onSelect }: WeekGridProps) {
    const monday = mondayOf(week)
    const days = Array.from({ length: 6 }, (_, i) => new Date(monday.getTime() + i * 86_400_000))
    return (
        <div className="week-grid" role="table" aria-label={`Semaine ${week}`}>
            <div className="week-grid__hours" aria-hidden="true">
                {Array.from({ length: LAST_HOUR - FIRST_HOUR }, (_, i) => (
                    <span key={i} className={`week-grid__hour week-grid__hour--${i}`}>
            {FIRST_HOUR + i} h
          </span>
                ))}
            </div>
            {days.map((d) => (
                <div key={d.toISOString()} className="week-grid__day" role="rowgroup">
                    <div className="week-grid__title" role="columnheader">
                        {d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' })}
                    </div>
                    <div className="week-grid__body">
                        {courses
                            .filter((c) => new Date(c.start).toDateString() === d.toDateString())
                            .map((c) => (
                                <CourseSlot key={c.id} course={c} label={label(c)} onSelect={onSelect} />
                            ))}
                    </div>
                </div>
            ))}
        </div>
    )
}