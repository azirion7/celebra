import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: { 'Content-Type': 'application/json' },
})

// ── Célébra ──────────────────────────────────────────────

export const createCelebra = (data) =>
  API.post('/api/celebra/create', data)

export const getCelebra = (linkId) =>
  API.get(`/api/celebra/${linkId}`)

export const updatePromise = (linkId, promiseText) =>
  API.put(`/api/celebra/${linkId}/promise`, {
    promise_text: promiseText,
  })

// ── Photos ───────────────────────────────────────────────

export const uploadPhoto = (linkId, file, caption = '', orderIndex = 0) => {
  const form = new FormData()
  form.append('file', file)
  form.append('caption', caption)
  form.append('order_index', orderIndex)
  return API.post(`/api/photos/${linkId}/upload`, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

// ── Contributeurs ────────────────────────────────────────

export const addContributor = (linkId, data) =>
  API.post(`/api/contributors/${linkId}/add`, data)

export const getContributorInfo = (linkId) =>
  API.get(`/api/contributors/${linkId}/info`)