// Link crée un lien vers la fiche sans recharger la page.
import { Link } from 'react-router-dom'
import { formatDate } from '../../utils/formatDate.js'

function ConferenceCard({ conference }) {
  return (
    <article>
      {conference?.img && (
        <img src={conference.img} alt="" />
      )}
      <h2>
        <Link to={`/conference/${conference.id}`}>
          {conference.title}
        </Link>
      </h2>
      {conference?.date && (
        <time dateTime={conference.date}>
          {formatDate(conference.date)}
        </time>
      )}
      {conference?.description && <p>{conference.description}</p>}
    </article>
  )
}

export default ConferenceCard
