import type { ReactNode } from 'react'
import { cx } from '../../../utils/cx'
import './Text.scss'

export interface TextProps {
    as?: 'p' | 'span' | 'div'
    tone?: 'default' | 'muted'
    size?: 'medium' | 'small'
    children: ReactNode
}

export function Text({ as: Tag = 'span', tone = 'default', size = 'medium', children }: TextProps) {
    const className = cx(tone === 'muted' && 'text--muted', size === 'small' && 'text--small')
    return <Tag className={className || undefined}>{children}</Tag>
}