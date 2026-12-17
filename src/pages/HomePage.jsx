import { useEffect, useState } from 'react'
import ConferenceCard from '../components/conference/ConferenceCard.jsx'
import Loading from '../components/shared/Loading.jsx'
import ErrorMessage from '../components/shared/ErrorMessage.jsx'
import { getConferences } from '../services/api.js'

function HomePage() {
  const [conferences, setConferences] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const callApi = async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await getConferences()
      setConferences(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error(err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    callApi()
  }, [])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return (
      <section>
        <h1>Conférences</h1>
        <ErrorMessage message={error} />
        <button type="button" onClick={callApi}>Réessayer</button>
      </section>
    )
  }

  return (
    <section>
      <h1>Conférences</h1>
      {conferences.length === 0 ? (
        <p>Aucune conférence disponible.</p>
      ) : (
        <div>
          {conferences.map((conference) => (
            <ConferenceCard
              key={conference.id}
              conference={conference}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default HomePage
