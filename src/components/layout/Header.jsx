import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

function Header() {
  const { isAuthenticated, isAdmin, logout } = useAuth()

  return (
    <header>
      <nav aria-label="Navigation principale">
        <NavLink to="/">Conférences</NavLink>
        {isAuthenticated ? (
          <>
            {isAdmin && <NavLink to="/admin/conferences">Administration</NavLink>}
            <button type="button" onClick={logout}>Déconnexion</button>
          </>
        ) : (
          <NavLink to="/auth">Connexion / Inscription</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header
