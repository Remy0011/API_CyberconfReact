import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, signup } from '../../services/api.js'
import { useAuth } from '../../hooks/useAuth.js'
import ErrorMessage from '../shared/ErrorMessage.jsx'
import Loading from '../shared/Loading.jsx'
import './AuthForm.css'

function AuthForm() {
  const navigate = useNavigate()
  const { saveAuthSession } = useAuth()
  const [loginId, setLoginId] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [signupId, setSignupId] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [signupLoading, setSignupLoading] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [signupError, setSignupError] = useState('')
  const [signupSuccess, setSignupSuccess] = useState('')

  async function handleLogin(event) {
    event.preventDefault()
    setLoginLoading(true)
    setLoginError('')

    try {
      const token = await login(loginId, loginPassword)
      await saveAuthSession(token, loginId)
      setLoginPassword('')
      navigate('/')
    } catch (error) {
      if (error.code === 'INVALID_CREDENTIALS') {
        setLoginError('Identifiant ou mot de passe incorrect')
      } else {
        setLoginError(error.message)
      }
    } finally {
      setLoginLoading(false)
    }
  }

  async function handleSignup(event) {
    event.preventDefault()
    setSignupLoading(true)
    setSignupError('')
    setSignupSuccess('')

    try {
      await signup(signupId, signupPassword)
      setSignupSuccess('Compte créé. Vous pouvez maintenant vous connecter.')
      setSignupPassword('')
    } catch (error) {
      if (error.code === 'USER_ALREADY_EXISTS') {
        setSignupError('Ce login est déjà utilisé.')
      } else if (error.status === 422 && error.details?.length) {
        setSignupError(
          error.details.map((detail) => detail.message).join(' '),
        )
      } else {
        setSignupError(error.message)
      }
    } finally {
      setSignupLoading(false)
    }
  }

  return (
    <div className="auth-form">
      <form aria-label="Connexion" onSubmit={handleLogin}>
        <h2>Connexion</h2>

        <label>
          Identifiant
          <input
            type="text"
            value={loginId}
            onChange={(event) => setLoginId(event.target.value)}
            autoComplete="username"
            required
          />
        </label>

        <label>
          Mot de passe
          <input
            type="password"
            value={loginPassword}
            onChange={(event) => setLoginPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        {loginLoading && <Loading />}
        <ErrorMessage message={loginError} />

        <button type="submit" disabled={loginLoading}>
          Se connecter
        </button>
      </form>

      <form aria-label="Inscription" onSubmit={handleSignup}>
        <h2>Inscription</h2>

        <label>
          Identifiant
          <input
            type="text"
            value={signupId}
            onChange={(event) => setSignupId(event.target.value)}
            autoComplete="username"
            required
          />
        </label>

        <label>
          Mot de passe
          <input
            type="password"
            value={signupPassword}
            onChange={(event) => setSignupPassword(event.target.value)}
            autoComplete="new-password"
            required
          />
        </label>

        {signupLoading && <Loading />}
        <ErrorMessage message={signupError} />
        {signupSuccess && <p role="status">{signupSuccess}</p>}

        <button type="submit" disabled={signupLoading}>
          S’inscrire
        </button>
      </form>
    </div>
  )
}

export default AuthForm
