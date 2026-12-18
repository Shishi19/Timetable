import { Alert } from '../Alert/Alert'
import { Button } from '../Button/Button'

export interface ErrorAlertProps {
    error: { message: string; fields?: Record<string, string> } | null | undefined
    onRetry?: () => void
}

export function ErrorAlert({ error, onRetry }: ErrorAlertProps) {
    if (!error) return null
    const text = error.fields ? Object.values(error.fields).join(' · ') : error.message
    return (
        <Alert tone="error" action={onRetry && <Button size="small" onClick={onRetry}>Réessayer</Button>}>
            {text}
        </Alert>
    )
}