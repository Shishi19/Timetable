import type { SelectHTMLAttributes } from 'react'

export interface SelectOption {
    value: string
    label: string
}

export interface SelectProps
    extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className' | 'style' | 'value' | 'onChange' | 'children'> {
    value: string
    options: SelectOption[]
    onChange: (value: string) => void
    placeholder?: string
}

export function Select({ value, options, onChange, placeholder, ...props }: SelectProps) {
    return (
        <select value={value} onChange={(e) => onChange(e.target.value)} {...props}>
            {placeholder !== undefined && <option value="">{placeholder}</option>}
            {options.map((o) => (
                <option key={o.value} value={o.value}>
                    {o.label}
                </option>
            ))}
        </select>
    )
}