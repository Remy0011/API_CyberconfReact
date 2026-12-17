import { useCallback, useEffect, useState } from 'react'
import ConferenceForm from '../components/conference/ConferenceForm.jsx'
import Loading from '../components/shared/Loading.jsx'
import ErrorMessage from '../components/shared/ErrorMessage.jsx'
import { useAuth } from '../hooks/useAuth.js'
import {
  createConference,
  deleteConference,
  getConferences,
  updateConference,
} from '../services/api.js'
import './AdminConferencesPage.css'

function AdminConferencesPage() {
  const { token } = useAuth()
  const [conferences, setConferences] = useState([])
  const [selectedConference, setSelectedConference] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState('')

  // useCallback conserve cette fonction entre les rendus avec la liste vide de dépendances.
  // useEffect peut donc utiliser loadConferences sans recevoir une nouvelle fonction à chaque affichage.
  const loadConferences = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await getConferences()
      setConferences(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadConferences()
  }, [loadConferences])

  async function handleSave(conferenceData) {
    setSaving(true)
    setError(null)
    setSuccess('')

    try {
      if (selectedConference) {
        await updateConference(
          selectedConference.id,
          conferenceData,
          token,
        )
        setSuccess('Conférence modifiée.')
      } else {
        await createConference(conferenceData, token)
        setSuccess('Conférence créée.')
      }

      setSelectedConference(null)
      await loadConferences()
    } catch (err) {
      setError(err)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(conference) {
    // window.confirm demande une confirmation avant une suppression définitive.
    const confirmed = window.confirm(
      `Supprimer la conférence « ${conference.title} » ?`,
    )

    if (!confirmed) {
      return
    }

    setSaving(true)
    setError(null)
    setSuccess('')

    try {
      await deleteConference(conference.id, token)
      setSuccess('Conférence supprimée.')
      await loadConferences()
    } catch (err) {
      setError(err)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="admin-conferences">
      <h1>Administration des conférences</h1>

      {success && <p className="admin-success" role="status">{success}</p>}
      {error && !error.details?.length && (
        <ErrorMessage message={error.message} />
      )}

      <ConferenceForm
        conference={selectedConference}
        onSave={handleSave}
        loading={saving}
        error={error}
      />

      <h2>Liste des conférences</h2>

      {loading ? (
        <Loading />
      ) : (
        <div className="admin-conference-list">
          {conferences.map((conference) => (
            <article
              className="admin-conference-row"
              key={conference.id}
            >
              <div>
                <strong>{conference.title}</strong>
              </div>
              <div className="admin-conference-actions">
                <button
                  type="button"
                  onClick={() => setSelectedConference(conference)}
                  disabled={saving}
                >
                  Modifier
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(conference)}
                  disabled={saving}
                >
                  Supprimer
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedConference && (
        <button
          type="button"
          onClick={() => setSelectedConference(null)}
        >
          Annuler la modification
        </button>
      )}
    </section>
  )
}

export default AdminConferencesPage
