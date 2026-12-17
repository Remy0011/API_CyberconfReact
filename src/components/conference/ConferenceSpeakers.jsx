import './ConferenceSpeakers.css'

function ConferenceSpeakers({ speakers }) {
  if (!speakers?.length) {
    return null
  }

  return (
    <section className="conference-speakers">
      <h2>Intervenants</h2>
      <ul>
        {speakers.map((speaker) => (
          <li key={speaker._id || `${speaker.firstname}-${speaker.lastname}`}>
            {speaker.firstname} {speaker.lastname}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ConferenceSpeakers
