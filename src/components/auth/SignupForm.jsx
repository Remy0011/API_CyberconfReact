import { useState } from 'react'
import { signup } from '../../services/api.js'
import ErrorMessage from '../shared/ErrorMessage.jsx'
import Loading from '../shared/Loading.jsx'

function SignupForm() {
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [details, setDetails] = useState([])

  function getFieldDetail(field) {
    return details.find((item) => item.field === field)?.message
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    setDetails([])

    try {
      await signup(loginId, password)
      setSuccess('Compte créé. Vous pouvez maintenant vous connecter.')
      setPassword('')
    } catch (err) {
      setDetails(err.details || [])
      setError(
        err.code === 'USER_ALREADY_EXISTS'
          ? 'Ce login est déjà utilisé.'
          : err.message,
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form aria-label="Inscription" onSubmit={handleSubmit}>
      <h2>Inscription</h2>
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
          autoComplete="new-password"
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
      {success && <p role="status">{success}</p>}
      <button type="submit" disabled={loading}>
        S’inscrire
      </button>
    </form>
  )
}

export default SignupForm
