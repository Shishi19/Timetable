import type { ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import './Page.scss'

export interface PageProps {
    narrow?: boolean
    children: ReactNode
}

export function Page({ narrow = false, children }: PageProps) {
    return <div className={cx('page', narrow && 'page--narrow')}>{children}</div>
}