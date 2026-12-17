import { Link } from 'react-router-dom'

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
      {conference?.date && <time dateTime={conference.date}>{conference.date}</time>}
      {conference?.description && <p>{conference.description}</p>}
    </article>
  )
}

export default ConferenceCard
