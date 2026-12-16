import type { ButtonHTMLAttributes } from 'react'
import { cx } from '../../../utils/cx'
import './Button.scss'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style'> {
    variant?: 'default' | 'primary' | 'danger' | 'ghost'
    size?: 'medium' | 'small'
}

export function Button({ variant = 'default', size = 'medium', type = 'button', ...props }: ButtonProps) {
    return (
        <button
            type={type}
            className={cx('btn', variant !== 'default' && `btn--${variant}`, size === 'small' && 'btn--small')}
            {...props}
        />
    )
}