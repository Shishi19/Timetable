import type { ReactNode } from 'react'
import './PageHeader.scss'

export interface PageHeaderProps {
    title: string
    children?: ReactNode
}

export function PageHeader({ title, children }: PageHeaderProps) {
    return (
        <div className="page-header">
            <h1>{title}</h1>
            {children}
        </div>
    )
}