import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { apiFetch } from '../lib/apiClient'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      setUser(null)
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    apiFetch('/user')
      .then(setUser)
      .catch(() => {
        localStorage.removeItem('token')
        setToken(null)
        setUser(null)
      })
      .finally(() => setIsLoading(false))
  }, [token])

  const register = useCallback(async (name, email, password, passwordConfirmation) => {
    const data = await apiFetch('/register', {
      method: 'POST',
      body: { name, email, password, password_confirmation: passwordConfirmation },
    })
    localStorage.setItem('token', data.token)
    setUser(data.user)
    setToken(data.token)
    return data.user
  }, [])

  const login = useCallback(async (email, password) => {
    const data = await apiFetch('/login', {
      method: 'POST',
      body: { email, password },
    })
    localStorage.setItem('token', data.token)
    setUser(data.user)
    setToken(data.token)
    return data.user
  }, [])

  const logout = useCallback(async () => {
    try {
      await apiFetch('/logout', { method: 'POST' })
    } finally {
      localStorage.removeItem('token')
      setToken(null)
      setUser(null)
    }
  }, [])

  const value = { user, token, isLoading, register, login, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
