import { createContext, useContext, useState, type ReactNode } from 'react'
import { authApi } from '../api/auth'
import { setAccessToken } from '../api/tokens'
import type { UserDto } from '../api/types'

interface AuthContextValue {
    user: UserDto | null
    login: (email: string, password: string) => Promise<void>
    logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserDto | null>(null)

    async function login(email: string, password: string) {
        const res = await authApi.login(email, password)
        setAccessToken(res.accessToken)
        setUser(res.user)
    }

    function logout() {
        setAccessToken(null)
        setUser(null)
    }

    return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
    const value = useContext(AuthContext)
    if (!value) throw new Error('useAuth doit être utilisé sous <AuthProvider>')
    return value
}

export function useUser(): UserDto {
    const { user } = useAuth()
    if (!user) throw new Error('Page protégée rendue sans utilisateur connecté')
    return user
}