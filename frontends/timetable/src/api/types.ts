export type Role = 'ADMIN' | 'USER'

export interface UserDto {
    id: string
    email: string
    displayName: string
    role: Role
    enabled: boolean
    createdAt: string
    updatedAt: string
}

export interface UserSummary {
    id: string
    displayName: string
}

export interface TokenResponse {
    accessToken: string
    refreshToken: string
    expiresIn: number
    user: UserDto
}

export interface ApiError {
    timestamp: string
    status: number
    code: string
    message: string
    path: string
    fields?: Record<string, string>
}

export interface Page<T> {
    content: T[]
    page: number
    size: number
    totalElements: number
    totalPages: number
}