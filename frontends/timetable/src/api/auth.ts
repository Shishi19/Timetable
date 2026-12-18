import { http } from './client'
import type { TokenResponse, UserDto } from './types'

export const authApi = {
    login: (email: string, password: string) => http.post<TokenResponse>('/api/auth/login', { email, password }),
    me: () => http.get<UserDto>('/api/auth/me'),
}