import { useCallback, useEffect, useState, type DependencyList } from 'react'
import { asApiError } from '../api/errors'
import type { ApiError } from '../api/types'

export interface AsyncState<T> {
    data: T | undefined
    error: ApiError | null
    loading: boolean
    reload: () => void
}

export function useAsync<T>(load: () => Promise<T> | null, deps: DependencyList): AsyncState<T> {
    const [state, setState] = useState<Omit<AsyncState<T>, 'reload'>>({ data: undefined, error: null, loading: true })
    const [version, setVersion] = useState(0)

    useEffect(() => {
        const promise = load()
        if (!promise) {
            setState({ data: undefined, error: null, loading: false })
            return
        }
        let current = true
        setState((s) => ({ ...s, error: null, loading: true }))
        promise.then(
            (data) => current && setState({ data, error: null, loading: false }),
            (e: unknown) => current && setState((s) => ({ ...s, error: asApiError(e), loading: false })),
        )
        return () => {
            current = false
        }
    }, [...deps, version])

    const reload = useCallback(() => setVersion((v) => v + 1), [])
    return { ...state, reload }
}