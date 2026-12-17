import './UserTable.css'

function UserTable({ users, currentLogin, loading, onChangeType }) {
  if (!users.length) {
    return <p>Aucun utilisateur trouvé.</p>
  }

  return (
    <table className="user-table" aria-label="Liste des utilisateurs">
      <thead>
        <tr>
          <th>Login</th>
          <th>Type</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => {
          const isCurrentUser = user.id === currentLogin

          return (
            <tr key={user._id || user.id}>
              <td>{user.id}</td>
              <td>{user.type}</td>
              <td>
                <button
                  type="button"
                  onClick={() =>
                    onChangeType(
                      user.id,
                      user.type === 'admin' ? 'user' : 'admin',
                    )
                  }
                  disabled={isCurrentUser || loading}
                  title={
                    isCurrentUser
                      ? 'Vous ne pouvez pas modifier votre propre compte'
                      : ''
                  }
                >
                  {user.type === 'admin'
                    ? 'Passer en utilisateur'
                    : 'Passer en administrateur'}
                </button>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export default UserTable
