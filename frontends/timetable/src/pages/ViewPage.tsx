import {useState} from 'react'
import {WeekGrid, WeekNav} from '../components/timetable'
import {ErrorAlert, Select, Row} from "../components/elements";
import {PageHeader, Page} from "../components/layout";
import { isoWeekOf } from '../utils/dates'
import { timetableApi, type WeekFilter } from '../api/timetable'
import { useUser } from '../Auth/AuthContext'
import {useAsync} from "../hooks/useAsync";

type Kind = 'groupId' | 'teacherId' | 'roomId'

const KINDS = [
    { value: 'groupId', label: 'Par groupe' },
    { value: 'teacherId', label: 'Par enseignant' },
    { value: 'roomId', label: 'Par salle' },
]

export default function ViewPage() {
    const isAdmin = useUser().role === 'ADMIN'
    const [week, setWeek] = useState(isoWeekOf(new Date()))
    const [kind, setKind] = useState<Kind>('groupId')
    const [target, setTarget] = useState('')
    const refs = useAsync(() => Promise.all([timetableApi.groups(), timetableApi.rooms(), timetableApi.listPeople(isAdmin)]), [isAdmin])
    const [groups = [], rooms = [], people = []] = refs.data ?? []
    const teachers = people.filter((p) => p.teacher !== false)

    const options = kind === 'groupId' ? groups.map((g) => ({ value: g.id, label: g.name })) : kind === 'roomId' ? rooms.map((r) => ({ value: r.id, label: r.name })) : teachers.map((t) => ({ value: t.id, label: t.displayName }))
    const selected = target || options[0]?.value || ''
    const courses = useAsync(() => (selected ? timetableApi.week(week, { [kind]: selected } as WeekFilter) : null), [week, kind, selected])

    function changeKind(k: Kind) {
        setKind(k)
        setTarget('')
    }

    return (
        <Page>
            <PageHeader title="Consulter">
                <WeekNav week={week} onChange={setWeek} />
            </PageHeader>
            <Row>
                <Select value={kind} onChange={(v) => changeKind(v as Kind)} options={KINDS} aria-label="Vue" />
                <Select value={selected} onChange={setTarget} options={options} aria-label="Sélection" />
            </Row>
            <ErrorAlert error={refs.error ?? courses.error} onRetry={refs.error ? refs.reload : courses.reload} />
            <WeekGrid week={week} courses={courses.data ?? []} label={(c) => kind === 'groupId' ? `${c.teacherName} · ${c.roomName}` : kind === 'roomId' ? `${c.groupName} · ${c.teacherName}` : `${c.groupName} · ${c.roomName}`} />
        </Page>
    )
}