import client from '@/api/client'
import type { LoginRequest, AuthResponse } from '../types'

export const authApi = {
    login: async (data: LoginRequest): Promise<AuthResponse> => {
        const res = await client.post<AuthResponse>('/api/auth/login', data)
        return res.data
    },

    logout: async (refreshToken: string): Promise<void> => {
        await client.post('/api/auth/logout', { refreshToken })
    },

    refresh: async (refreshToken: string): Promise<AuthResponse> => {
        const res = await client.post<AuthResponse>('/api/auth/refresh', { refreshToken })
        return res.data
    },
}