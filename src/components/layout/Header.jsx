import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'

function Header() {
  const { isAuthenticated, isAdmin, logout } = useAuth()

  return (
    <header>
      <nav aria-label="Navigation principale">
        <NavLink to="/">Conférences</NavLink>
        {isAuthenticated ? (
          <>
            {isAdmin && (
              <>
                <NavLink to="/admin/conferences">
                  Administration conférences
                </NavLink>
                <NavLink to="/admin/users">
                  Administration utilisateurs
                </NavLink>
              </>
            )}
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
