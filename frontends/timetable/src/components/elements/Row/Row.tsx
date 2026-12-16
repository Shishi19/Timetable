import type { ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import './Row.scss'

export interface RowProps {
    justify?: 'start' | 'between'
    children: ReactNode
}

export function Row({ justify = 'start', children }: RowProps) {
    return <div className={cx('row', justify === 'between' && 'row--between')}>{children}</div>
}