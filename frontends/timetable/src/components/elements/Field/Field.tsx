import type { ReactNode } from 'react'
import './Field.scss'

export interface FieldProps {
    label: string
    children: ReactNode
    hint?: string
    error?: string
    inline?: boolean
}

export function Field({ label, children, hint, error, inline = false }: FieldProps) {
    if (inline) {
        return (
            <label>
                {label} {children}
            </label>
        )
    }
    return (
        <label className="field">
            <span>{label}</span>
            {children}
            {error ? <small className="field__error">{error}</small> : hint && <small className="field__hint">{hint}</small>}
        </label>
    )
}