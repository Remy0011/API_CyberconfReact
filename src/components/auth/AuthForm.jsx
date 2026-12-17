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
  const [loginDetails, setLoginDetails] = useState([])
  const [signupDetails, setSignupDetails] = useState([])

  function getFieldDetail(details, field) {
    const detail = details.find((item) => item.field === field)
    return detail?.message
  }

  async function handleLogin(event) {
    event.preventDefault()
    setLoginLoading(true)
    setLoginError('')
    setLoginDetails([])

    try {
      const token = await login(loginId, loginPassword)
      await saveAuthSession(token, loginId)
      setLoginPassword('')
      navigate('/')
    } catch (error) {
      setLoginDetails(error.details || [])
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
    setSignupDetails([])

    try {
      await signup(signupId, signupPassword)
      setSignupSuccess('Compte créé. Vous pouvez maintenant vous connecter.')
      setSignupPassword('')
    } catch (error) {
      setSignupDetails(error.details || [])
      if (error.code === 'USER_ALREADY_EXISTS') {
        setSignupError('Ce login est déjà utilisé.')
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
          {getFieldDetail(loginDetails, 'id') && (
            <span className="field-error">
              {getFieldDetail(loginDetails, 'id')}
            </span>
          )}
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
          {getFieldDetail(loginDetails, 'password') && (
            <span className="field-error">
              {getFieldDetail(loginDetails, 'password')}
            </span>
          )}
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
          {getFieldDetail(signupDetails, 'id') && (
            <span className="field-error">
              {getFieldDetail(signupDetails, 'id')}
            </span>
          )}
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
          {getFieldDetail(signupDetails, 'password') && (
            <span className="field-error">
              {getFieldDetail(signupDetails, 'password')}
            </span>
          )}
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
