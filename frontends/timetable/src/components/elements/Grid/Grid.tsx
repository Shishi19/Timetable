import type { ReactNode } from 'react'
import './Grid.scss'

export interface GridProps {
    children: ReactNode
}

export function Grid({ children }: GridProps) {
    return <div className="grid">{children}</div>
}