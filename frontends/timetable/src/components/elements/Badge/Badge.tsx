import type { ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import './Badge.scss'

export interface BadgeProps {
    tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
    children: ReactNode
}

export function Badge({ tone = 'neutral', children }: BadgeProps) {
    return <span className={cx('badge', tone !== 'neutral' && `badge--${tone}`)}>{children}</span>
}