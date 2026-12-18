import { useState } from 'react'
import { asApiError } from '../api/errors'
import type { ApiError } from '../api/types'


export function useAction() {
    const [pending, setPending] = useState(false)
    const [error, setError] = useState<ApiError | null>(null)
    const [success, setSuccess] = useState<string | null>(null)

    async function run(action: () => Promise<unknown>, successMessage?: string): Promise<boolean> {
        setPending(true)
        setError(null)
        setSuccess(null)
        try {
            await action()
            setSuccess(successMessage ?? null)
            return true
        } catch (e) {
            setError(asApiError(e))
            return false
        } finally {
            setPending(false)
        }
    }

    return { run, pending, error, success }
}