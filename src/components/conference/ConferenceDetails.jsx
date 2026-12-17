import { formatDate } from '../../utils/formatDate.js'
import './ConferenceDetails.css'

function ConferenceDetails({ conference }) {
  return (
    <section className="conference-details">
      {conference.img && (
        <img src={conference.img} alt="" />
      )}

      <h1>{conference.title}</h1>

      {conference.date && (
        <time dateTime={conference.date}>
          {formatDate(conference.date)}
        </time>
      )}

      {conference.duration && (
        <p>Durée : {conference.duration} heures</p>
      )}

      {conference.description && <p>{conference.description}</p>}
      {conference.content && <p>{conference.content}</p>}
    </section>
  )
}

export default ConferenceDetails
