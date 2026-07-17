import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

const api = axios.create({
  baseURL: API_URL,
})

// Attach the stored token to every request, if we have one
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// If the token is invalid/expired, clear it so the app falls back to logged-out state
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token')
    }
    return Promise.reject(error)
  }
)

// ---- Auth ----

// The backend's /login route expects OAuth2PasswordRequestForm:
// x-www-form-urlencoded with 'username' (the email) and 'password'
export const login = (email, password) => {
  const form = new URLSearchParams()
  form.append('username', email)
  form.append('password', password)
  return api.post('/login', form, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
}

export const register = (email, password) =>
  api.post('/users/', { email, password })

// ---- Books ----

export const getBooks = () => api.get('/books/')

export const getBook = (id) => api.get(`/books/${id}`)

export const createBook = (book) => api.post('/books/', book)

export const updateBook = (id, book) => api.put(`/books/${id}`, book)

export const deleteBook = (id) => api.delete(`/books/${id}`)

export default api
