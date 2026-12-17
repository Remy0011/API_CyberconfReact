export const API_URL = 'http://localhost:4555'

async function apiFetch(path, options = {}) {
  let response

  try {
    response = await fetch(`${API_URL}${path}`, options)
  } catch (error) {
    // Seule une erreur réseau du fetch doit être présentée comme serveur injoignable.
    if (error instanceof TypeError) {
      throw new Error("Le serveur est injoignable")
    }

    throw error
  }

  const text = await response.text()
  let data = {}
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = {}
    }
  }

  if (!response.ok) {
    if (response.status === 401 && path !== '/login') {
      localStorage.removeItem('token')
      localStorage.removeItem('login')
      // CustomEvent déclenche l'événement global qui centralise la déconnexion.
      window.dispatchEvent(new CustomEvent('auth:logout'))
    }

    let message = data.message || 'Une erreur est survenue.'
    if (response.status === 500 || response.status === 503) {
      message = 'Une erreur est survenue. Réessayez plus tard.'
    }

    const error = new Error(message)
    error.status = response.status
    error.code = data.code
    error.details = data.details || []
    throw error
  }

  return data
}

export async function getConferences() {
  return apiFetch('/conferences')
}

export async function getConference(id) {
  // encodeURIComponent protège l'identifiant avant de l'insérer dans l'URL.
  return apiFetch(`/conference/${encodeURIComponent(id)}`)
}

export async function signup(loginId, password) {
  return apiFetch('/signup', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ id: loginId, password }),
  })
}

export async function login(loginId, password) {
  const token = await apiFetch('/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ id: loginId, password }),
  })

  return token
}

export async function checkIsAdmin(token) {
  const data = await apiFetch('/isadmin', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  return data.isAdmin
}

export async function createConference(conference, token) {
  return apiFetch('/conference', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(conference),
  })
}

export async function updateConference(id, conference, token) {
  return apiFetch(`/conference/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(conference),
  })
}

export async function deleteConference(id, token) {
  return apiFetch(`/conference/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export async function getUsers(token) {
  const data = await apiFetch('/users', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (Array.isArray(data)) {
    return data
  }

  return Array.isArray(data.value) ? data.value : []
}

export async function updateUserType(id, newType, token) {
  return apiFetch(`/usertype/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ newType }),
  })
}
