import { createContext, useContext, useState, useCallback } from 'react'
import * as api from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('access_token'))

  const isAuthenticated = Boolean(token)

  const signIn = useCallback(async (email, password) => {
    const { data } = await api.login(email, password)
    localStorage.setItem('access_token', data.access_token)
    setToken(data.access_token)
    return data
  }, [])

  const signUp = useCallback(async (email, password) => {
    await api.register(email, password)
    // Registration succeeded — log the new user straight in
    await api.login(email, password).then(({ data }) => {
      localStorage.setItem('access_token', data.access_token)
      setToken(data.access_token)
    })
  }, [])

  const signOut = useCallback(() => {
    localStorage.removeItem('access_token')
    setToken(null)
  }, [])

  return (
    <AuthContext.Provider value={{ isAuthenticated, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
