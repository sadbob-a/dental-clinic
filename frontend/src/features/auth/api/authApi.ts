import { apiClient } from '@/api/client'
import type { LoginRequest, AuthResponse } from '../types'

export const authApi = {
    login: (data: LoginRequest) =>
        apiClient.post<AuthResponse>('/api/auth/login', data),

    logout: (refreshToken: string) =>
        apiClient.post('/api/auth/logout', { refreshToken }),

    refresh: (refreshToken: string) =>
        apiClient.post<AuthResponse>('/api/auth/refresh', { refreshToken }),
}