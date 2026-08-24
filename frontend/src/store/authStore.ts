import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthUser {
    email: string
    fullName: string
    role: 'ADMIN' | 'RECEPTIONIST' | 'DENTIST'
}

interface AuthState {
    user: AuthUser | null
    isAuthenticated: boolean
    setUser: (user: AuthUser) => void
    clearAuth: () => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            setUser: (user) => set({ user, isAuthenticated: true }),
            clearAuth: () => set({ user: null, isAuthenticated: false }),
        }),
        { name: 'df_auth' }
    )
)