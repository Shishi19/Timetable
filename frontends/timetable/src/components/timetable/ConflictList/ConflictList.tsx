import type { ConflictDto } from '../../../mocks/api'
import './ConflictList.scss'

export interface ConflictListProps {
    conflicts: ConflictDto[]
}

export function ConflictList({ conflicts }: ConflictListProps) {
    return (
        <ul className="conflict-list">
            {conflicts.map((c) => (
                <li key={c.code}>
                    <strong>{c.code}</strong> — {c.message}
                </li>
            ))}
        </ul>
    )
}