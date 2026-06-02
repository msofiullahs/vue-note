import { defineStore } from 'pinia'
import api from '@/services/api'

function extractError(err) {
  if (err.response?.data?.message) return err.response.data.message
  if (err.response?.data?.errors) {
    const first = Object.values(err.response.data.errors)[0]
    return Array.isArray(first) ? first[0] : String(first)
  }
  return err.message || 'Something went wrong'
}

export const useNotesStore = defineStore('notes', {
  state: () => ({
    items: [],
    pagination: {
      currentPage: 1,
      lastPage: 1,
      perPage: 15,
      total: 0,
    },
    current: null,
    loading: false,
    saving: false,
    error: null,
  }),

  actions: {
    async fetchNotes({ page = 1, perPage = 15, search = '' } = {}) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.get('/notes', {
          params: { page, per_page: perPage, search: search || undefined },
        })

        // Laravel paginator shape: { data, current_page, last_page, per_page, total }
        const payload = data.data !== undefined ? data : { data: data }
        this.items = payload.data
        this.pagination = {
          currentPage: payload.current_page ?? 1,
          lastPage: payload.last_page ?? 1,
          perPage: payload.per_page ?? perPage,
          total: payload.total ?? payload.data.length,
        }
        return this.items
      } catch (err) {
        this.error = extractError(err)
        throw err
      } finally {
        this.loading = false
      }
    },

    async fetchNote(id) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.get(`/notes/${id}`)
        this.current = data.data ?? data
        return this.current
      } catch (err) {
        this.error = extractError(err)
        throw err
      } finally {
        this.loading = false
      }
    },

    async createNote(payload) {
      this.saving = true
      this.error = null
      try {
        const { data } = await api.post('/notes', payload)
        return data.data ?? data
      } catch (err) {
        this.error = extractError(err)
        throw err
      } finally {
        this.saving = false
      }
    },

    async updateNote(id, payload) {
      this.saving = true
      this.error = null
      try {
        const { data } = await api.put(`/notes/${id}`, payload)
        return data.data ?? data
      } catch (err) {
        this.error = extractError(err)
        throw err
      } finally {
        this.saving = false
      }
    },

    async deleteNote(id) {
      this.error = null
      try {
        await api.delete(`/notes/${id}`)
        this.items = this.items.filter((n) => n.id !== id)
      } catch (err) {
        this.error = extractError(err)
        throw err
      }
    },

    clearCurrent() {
      this.current = null
    },
  },
})
