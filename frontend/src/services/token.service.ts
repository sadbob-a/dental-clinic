const ACCESS_TOKEN_KEY  = 'df_access_token'
const REFRESH_TOKEN_KEY = 'df_refresh_token'
const USER_KEY          = 'df_user'

export const tokenService = {
    getAccessToken:  () => localStorage.getItem(ACCESS_TOKEN_KEY),
    getRefreshToken: () => localStorage.getItem(REFRESH_TOKEN_KEY),
    getUser:         () => {
        const u = localStorage.getItem(USER_KEY)
        return u ? JSON.parse(u) : null
    },

    setTokens: (accessToken: string, refreshToken: string) => {
        localStorage.setItem(ACCESS_TOKEN_KEY,  accessToken)
        localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
    },

    setUser: (user: object) => {
        localStorage.setItem(USER_KEY, JSON.stringify(user))
    },

    clear: () => {
        localStorage.removeItem(ACCESS_TOKEN_KEY)
        localStorage.removeItem(REFRESH_TOKEN_KEY)
        localStorage.removeItem(USER_KEY)
    },

    isAuthenticated: () => !!localStorage.getItem(ACCESS_TOKEN_KEY),
}