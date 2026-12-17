import './ConferenceStakeholders.css'

function ConferenceStakeholders({ stakeholders }) {
  if (!stakeholders?.length) {
    return null
  }

  return (
    <section className="conference-stakeholders">
      <h2>Parties prenantes</h2>
      <ul>
        {stakeholders.map((stakeholder) => (
          <li
            key={
              stakeholder._id ||
              `${stakeholder.firstname}-${stakeholder.lastname}`
            }
          >
            {stakeholder.img && (
              <img src={stakeholder.img} alt="" />
            )}
            <span>
              {stakeholder.firstname} {stakeholder.lastname}
              {stakeholder.job && ` - ${stakeholder.job}`}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ConferenceStakeholders
