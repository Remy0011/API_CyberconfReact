import { useEffect, useState } from 'react'
import UserTable from '../components/admin/UserTable.jsx'
import Loading from '../components/shared/Loading.jsx'
import ErrorMessage from '../components/shared/ErrorMessage.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { getUsers, updateUserType } from '../services/api.js'

function AdminUsersPage() {
  const { token, currentLogin } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState('')

  async function loadUsers() {
    setLoading(true)
    setError(null)

    try {
      const data = await getUsers(token)
      setUsers(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  async function handleChangeType(userId, newType) {
    setLoading(true)
    setError(null)
    setSuccess('')

    try {
      await updateUserType(userId, newType, token)
      setSuccess(`Le type de ${userId} a été modifié.`)
      await loadUsers()
    } catch (err) {
      setError(err)
      setLoading(false)
    }
  }

  return (
    <section>
      <h1>Administration des utilisateurs</h1>

      {success && <p role="status">{success}</p>}
      {error && <ErrorMessage message={error.message} />}

      {loading ? (
        <Loading />
      ) : (
        <UserTable
          users={users}
          currentLogin={currentLogin}
          loading={loading}
          onChangeType={handleChangeType}
        />
      )}
    </section>
  )
}

export default AdminUsersPage
