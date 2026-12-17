import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import Loading from '../shared/Loading.jsx'

function ProtectedAdminRoute({ children }) {
  const { isAuthenticated, isAdmin, isAuthLoading } = useAuth()

  if (isAuthLoading) {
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
