export interface CheckboxProps {
    label: string
    checked: boolean
    onChange: (checked: boolean) => void
    disabled?: boolean
}

export function Checkbox({ label, checked, onChange, disabled }: CheckboxProps) {
    return (
        <label>
            <input type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} /> {label}
        </label>
    )
}