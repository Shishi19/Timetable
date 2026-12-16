import type { ReactNode } from 'react'
import './Card.scss'

export interface CardProps {
    as?: 'div' | 'section' | 'aside'
    children: ReactNode
}

export function Card({ as: Tag = 'div', children }: CardProps) {
    return <Tag className="card">{children}</Tag>
}