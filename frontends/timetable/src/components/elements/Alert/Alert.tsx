import type { ReactNode } from 'react'
import './Alert.scss'

export interface AlertProps {
    tone: 'error' | 'success' | 'info' | 'warning'
    children: ReactNode
}

export function Alert({ tone, children }: AlertProps) {
    return (
        <div className={`alert alert--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
            {children}
        </div>
    )
}