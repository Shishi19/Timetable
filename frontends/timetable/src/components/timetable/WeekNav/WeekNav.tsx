import { isoWeekOf, mondayOf, shiftWeek } from '../../../utils/dates'
import { Row, Button } from '../../elements/'

export interface WeekNavProps {
    week: string
    onChange: (week: string) => void
}

export function WeekNav({ week, onChange }: WeekNavProps) {
    return (
        <Row>
            <Button size="small" onClick={() => onChange(shiftWeek(week, -1))} aria-label="Semaine précédente">
                ←
            </Button>
            <strong>
                {week} · {mondayOf(week).toLocaleDateString('fr-FR')}
            </strong>
            <Button size="small" onClick={() => onChange(shiftWeek(week, 1))} aria-label="Semaine suivante">
                →
            </Button>
            <Button variant="ghost" size="small" onClick={() => onChange(isoWeekOf(new Date()))}>
                Aujourd'hui
            </Button>
        </Row>
    )
}