import type { ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import './Table.scss'

export interface TableColumn<T> {
    key: string
    header?: ReactNode
    render: (row: T) => ReactNode
}

export interface TableProps<T> {
    columns: TableColumn<T>[]
    rows: T[]
    rowKey: (row: T) => string
    compact?: boolean
}

export function Table<T>({ columns, rows, rowKey, compact = false }: TableProps<T>) {
    return (
        <div className="table-wrap">
            <table className={cx('table', compact && 'table--compact')}>
                <thead>
                <tr>
                    {columns.map((c) => (
                        <th key={c.key}>{c.header}</th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {rows.map((row) => (
                    <tr key={rowKey(row)}>
                        {columns.map((c) => (
                            <td key={c.key}>{c.render(row)}</td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}