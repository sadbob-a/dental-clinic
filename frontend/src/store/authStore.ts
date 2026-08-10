import { create } from 'zustand'
import { tokenService } from '@/services/token.service'

export interface AuthUser {
    email:    string
    fullName: string
    role:     'ADMIN' | 'RECEPTIONIST' | 'DENTIST'
}

interface AuthState {
    user:          AuthUser | null
    isAuthenticated: boolean
    setAuth:       (user: AuthUser, accessToken: string, refreshToken: string) => void
    logout:        () => void
}

export const useAuthStore = create<AuthState>((set) => ({
    user:            tokenService.getUser(),
    isAuthenticated: tokenService.isAuthenticated(),

    setAuth: (user, accessToken, refreshToken) => {
        tokenService.setTokens(accessToken, refreshToken)
        tokenService.setUser(user)
        set({ user, isAuthenticated: true })
    },

    logout: () => {
        tokenService.clear()
        set({ user: null, isAuthenticated: false })
    },
}))