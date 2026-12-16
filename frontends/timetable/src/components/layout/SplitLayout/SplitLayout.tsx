import type { ReactNode } from 'react'
import './SplitLayout.scss'

export interface SplitLayoutProps {
    children: ReactNode
    side: ReactNode
}

export function SplitLayout({ children, side }: SplitLayoutProps) {
    return (
        <div className="split-layout">
            {children}
            {side}
        </div>
    )
}