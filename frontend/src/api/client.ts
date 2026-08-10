import axios from 'axios'
import { tokenService } from '@/services/token.service'
import { env } from '@/config/env'

const client = axios.create({
    baseURL: env.apiUrl,
    headers: { 'Content-Type': 'application/json' },
})

// Attach access token to every request
client.interceptors.request.use((config) => {
    const token = tokenService.getAccessToken()
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// Handle 401 — try refresh token
client.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config

        if (error.response?.status === 401 && !original._retry) {
            original._retry = true
            const refreshToken = tokenService.getRefreshToken()

            if (refreshToken) {
                try {
                    const { data } = await axios.post(
                        `${env.apiUrl}/api/auth/refresh`,
                        { refreshToken }
                    )
                    tokenService.setTokens(data.accessToken, data.refreshToken)
                    original.headers.Authorization = `Bearer ${data.accessToken}`
                    return client(original)
                } catch {
                    tokenService.clear()
                    window.location.href = '/login'
                }
            } else {
                tokenService.clear()
                window.location.href = '/login'
            }
        }

        return Promise.reject(error)
    }
)

export default client