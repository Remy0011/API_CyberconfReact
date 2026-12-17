import { createContext, useEffect, useState } from 'react'
import { checkIsAdmin } from '../services/api.js'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [currentLogin, setCurrentLogin] = useState(
    () => localStorage.getItem('login') || '',
  )
  const [isAdmin, setIsAdmin] = useState(false)
  const [isAuthLoading, setIsAuthLoading] = useState(Boolean(token))

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('login')
    setToken(null)
    setCurrentLogin('')
    setIsAdmin(false)
    setIsAuthLoading(false)
  }

  useEffect(() => {
    const handleLogout = () => {
      logout()
      window.location.replace('/auth')
    }

    window.addEventListener('auth:logout', handleLogout)

    return () => {
      window.removeEventListener('auth:logout', handleLogout)
    }
  }, [])

  const saveAuthSession = async (newToken, loginId) => {
    localStorage.setItem('token', newToken)
    localStorage.setItem('login', loginId)
    setToken(newToken)
    setCurrentLogin(loginId)

    try {
      const admin = await checkIsAdmin(newToken)
      setIsAdmin(admin)
    } catch (error) {
      if (
        error.status === 401 &&
        [
          'TOKEN_MISSING',
          'TOKEN_MALFORMED',
          'TOKEN_INVALID',
          'TOKEN_EXPIRED',
          'TOKEN_USER_NOT_FOUND',
        ].includes(error.code)
      ) {
        logout()
        window.location.replace('/auth')
      }
    }
  }

  useEffect(() => {
    if (!token) {
      setIsAuthLoading(false)
      return
    }

    async function checkSession() {
      try {
        const admin = await checkIsAdmin(token)
        setIsAdmin(admin)
      } catch (error) {
        if (
          error.status === 401 &&
          [
            'TOKEN_MISSING',
            'TOKEN_MALFORMED',
            'TOKEN_INVALID',
            'TOKEN_EXPIRED',
            'TOKEN_USER_NOT_FOUND',
          ].includes(error.code)
        ) {
          logout()
          window.location.replace('/auth')
        }
      } finally {
        setIsAuthLoading(false)
      }
    }

    checkSession()
  }, [token])

  const value = {
    token,
    currentLogin,
    saveAuthSession,
    isAuthenticated: Boolean(token),
    isAdmin,
    isAuthLoading,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

