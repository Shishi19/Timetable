import type { ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import './ProgressBar.scss'

export interface ProgressBarProps {
    label: ReactNode
    value: number
    max: number
    tone?: 'success' | 'accent'
}

export function ProgressBar({ label, value, max, tone = 'success' }: ProgressBarProps) {
    return (
        <label className="progress-bar">
            {label} <progress className={cx('progress-bar__meter', tone === 'accent' && 'progress-bar__meter--accent')} value={value} max={max} />
        </label>
    )
}