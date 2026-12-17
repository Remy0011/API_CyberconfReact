import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../../services/api.js'
import { useAuth } from '../../hooks/useAuth.js'
import ErrorMessage from '../shared/ErrorMessage.jsx'
import Loading from '../shared/Loading.jsx'

function LoginForm() {
  const navigate = useNavigate()
  const { saveAuthSession } = useAuth()
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [details, setDetails] = useState([])

  function getFieldDetail(field) {
    return details.find((item) => item.field === field)?.message
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setDetails([])

    try {
      const token = await login(loginId, password)
      await saveAuthSession(token, loginId)
      setPassword('')
      navigate('/')
    } catch (err) {
      setDetails(err.details || [])
      setError(
        err.code === 'INVALID_CREDENTIALS'
          ? 'Identifiant ou mot de passe incorrect'
          : err.message,
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form aria-label="Connexion" onSubmit={handleSubmit}>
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
        {getFieldDetail('id') && (
          <span className="field-error">{getFieldDetail('id')}</span>
        )}
      </label>
      <label>
        Mot de passe
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
        />
        {getFieldDetail('password') && (
          <span className="field-error">
            {getFieldDetail('password')}
          </span>
        )}
      </label>
      {loading && <Loading />}
      <ErrorMessage message={error} />
      <button type="submit" disabled={loading}>
        Se connecter
      </button>
    </form>
  )
}

export default LoginForm
