import axios from 'axios'
import { tokenService } from '@/services/token.service'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8002'

export const apiClient = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use((config) => {
    const token = tokenService.getAccessToken()
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            tokenService.clearTokens()
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)