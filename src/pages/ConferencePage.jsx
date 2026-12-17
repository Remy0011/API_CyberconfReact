import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import Loading from '../components/shared/Loading.jsx'
import ErrorMessage from '../components/shared/ErrorMessage.jsx'
import ConferenceDetails from '../components/conference/ConferenceDetails.jsx'
import ConferenceAddress from '../components/conference/ConferenceAddress.jsx'
import ConferenceSpeakers from '../components/conference/ConferenceSpeakers.jsx'
import ConferenceStakeholders from '../components/conference/ConferenceStakeholders.jsx'
import { getConference } from '../services/api.js'
import './ConferencePage.css'

function ConferencePage() {
  const { id } = useParams()
  const [conference, setConference] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    async function callApi() {
      setLoading(true)
      setError(null)
      setNotFound(false)

      try {
        const data = await getConference(id)
        setConference(data)
      } catch (err) {
        if (err.code === 'CONFERENCE_NOT_FOUND') {
          setNotFound(true)
        } else {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    callApi()
  }, [id])

  if (loading) {
    return <Loading />
  }

  if (notFound) {
    return <Navigate to="/404" replace />
  }

  if (error) {
    return (
      <section>
        <h1>Fiche conférence</h1>
        <ErrorMessage message={error} />
      </section>
    )
  }

  if (!conference) {
    return null
  }

  const design = conference.design || {}

  return (
    <article
      className="conference-page"
      style={{
        '--conference-main': design.mainColor || '#1f2937',
        '--conference-second': design.secondColor || '#1f2937',
      }}
    >
      <ConferenceDetails conference={conference} />
      <ConferenceAddress osMap={conference.osMap} />
      <ConferenceSpeakers speakers={conference.speakers} />
      <ConferenceStakeholders stakeholders={conference.stakeholders} />
    </article>
  )
}

export default ConferencePage
