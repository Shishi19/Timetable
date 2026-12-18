import type { ReactNode } from 'react'
import './Alert.scss'
import { cx } from '../../../utils/cx'

export interface AlertProps {
    tone: 'error' | 'success' | 'info' | 'warning'
    children: ReactNode
    action?: ReactNode
}

export function Alert({ tone, children, action }: AlertProps) {
    return (
        <div className={cx('alert', `alert--${tone}`, action !== undefined && 'alert--with-action')}
             role={tone === 'error' ? 'alert' : 'status'}>
            {action === undefined ? children : <span>{children}</span>}
            {action}
        </div>
    )
}