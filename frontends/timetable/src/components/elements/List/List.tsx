import type { ReactNode } from 'react'
import './List.scss'

export interface ListProps<T> {
    items: T[]
    getKey: (item: T) => string
    renderItem: (item: T) => ReactNode
}

export function List<T>({ items, getKey, renderItem }: ListProps<T>) {
    return (
        <ul className="list">
            {items.map((item) => (
                <li key={getKey(item)}>{renderItem(item)}</li>
            ))}
        </ul>
    )
}