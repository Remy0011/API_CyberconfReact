import { createContext, useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { checkIsAdmin } from '../services/api.js'

export const AuthContext = createContext(null)

const INVALID_TOKEN_CODES = [
  'TOKEN_MISSING',
  'TOKEN_MALFORMED',
  'TOKEN_INVALID',
  'TOKEN_EXPIRED',
  'TOKEN_USER_NOT_FOUND',
]

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [currentLogin, setCurrentLogin] = useState(
    () => localStorage.getItem('login') || '',
  )
  const [isAdmin, setIsAdmin] = useState(false)
  const [isAuthLoading, setIsAuthLoading] = useState(Boolean(token))

  // useCallback mémorise la fonction logout entre les rendus.
  // Cela évite de créer une nouvelle fonction à chaque affichage : https://react.dev/reference/react/useCallback
  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('login')
    setToken(null)
    setCurrentLogin('')
    setIsAdmin(false)
    setIsAuthLoading(false)
  }, [])

  // Ces dépendances ne changent pas tant que logout et navigate sont stables,
  // donc useEffect n'a pas besoin de retirer puis réinstaller l'écouteur d'événements à chaque rendu.
  const redirectAfterLogout = useCallback(() => {
    logout()
    navigate('/auth', { replace: true })
  }, [logout, navigate])

  useEffect(() => {
    const handleLogout = () => {
      redirectAfterLogout()
    }

    // addEventListener reçoit les déconnexions déclenchées par apiFetch.
    window.addEventListener('auth:logout', handleLogout)

    return () => {
      window.removeEventListener('auth:logout', handleLogout)
    }
  }, [redirectAfterLogout])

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
        INVALID_TOKEN_CODES.includes(error.code)
      ) {
        redirectAfterLogout()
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
          INVALID_TOKEN_CODES.includes(error.code)
        ) {
          redirectAfterLogout()
        }
      } finally {
        setIsAuthLoading(false)
      }
    }

    checkSession()
  }, [token, redirectAfterLogout])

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

