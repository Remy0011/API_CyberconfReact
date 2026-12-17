import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import Loading from '../shared/Loading.jsx'
import { checkIsAdmin } from '../../services/api.js'

function ProtectedAdminRoute({ children }) {
  const { token, isAuthenticated, isAdmin, isAuthLoading } = useAuth()
  const [routeChecking, setRouteChecking] = useState(true)

  useEffect(() => {
    if (!token) {
      setRouteChecking(false)
      return
    }

    async function checkRouteAccess() {
      try {
        await checkIsAdmin(token)
      } catch {
        // apiFetch declenche deja la deconnexion et la redirection.
      } finally {
        setRouteChecking(false)
      }
    }

    checkRouteAccess()
  }, [token])

  if (isAuthLoading || routeChecking) {
    return <Loading />
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedAdminRoute
