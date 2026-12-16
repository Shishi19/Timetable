import type { ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import './Stack.scss'

export interface StackProps {
    gap?: 'medium' | 'small'
    children: ReactNode
}

export function Stack({ gap = 'medium', children }: StackProps) {
    return <div className={cx('stack', gap === 'small' && 'stack--small')}>{children}</div>
}