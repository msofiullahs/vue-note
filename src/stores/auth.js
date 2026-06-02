import { defineStore } from 'pinia'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('auth_token') || null,
    user: JSON.parse(localStorage.getItem('auth_user') || 'null'),
    loading: false,
    error: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    setSession(token, user) {
      this.token = token
      this.user = user
      localStorage.setItem('auth_token', token)
      localStorage.setItem('auth_user', JSON.stringify(user))
    },

    clearSession() {
      this.token = null
      this.user = null
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
    },

    async login(payload) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.post('/login', payload)
        this.setSession(data.token, data.user)
        return data
      } catch (err) {
        this.error = extractError(err)
        throw err
      } finally {
        this.loading = false
      }
    },

    async register(payload) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.post('/register', payload)
        this.setSession(data.token, data.user)
        return data
      } catch (err) {
        this.error = extractError(err)
        throw err
      } finally {
        this.loading = false
      }
    },

    async logout() {
      try {
        await api.post('/logout')
      } catch (err) {
        // ignore network errors on logout — clear local state anyway
      } finally {
        this.clearSession()
      }
    },

    async fetchMe() {
      try {
        const { data } = await api.get('/me')
        this.user = data
        localStorage.setItem('auth_user', JSON.stringify(data))
        return data
      } catch (err) {
        this.error = extractError(err)
        throw err
      }
    },
  },
})

function extractError(err) {
  if (err.response?.data?.message) return err.response.data.message
  if (err.response?.data?.errors) {
    const first = Object.values(err.response.data.errors)[0]
    return Array.isArray(first) ? first[0] : String(first)
  }
  return err.message || 'Something went wrong'
}
