import './ConferenceAddress.css'

function ConferenceAddress({ osMap }) {
  if (!osMap ||
    (!osMap.addressl1 &&
      !osMap.addressl2 &&
      !osMap.postalCode &&
      !osMap.city)) {
    return null
  }

  return (
    <section className="conference-address">
      <h2>Adresse</h2>
      {osMap.addressl1 && <p>{osMap.addressl1}</p>}
      {osMap.addressl2 && <p>{osMap.addressl2}</p>}
      {(osMap.postalCode || osMap.city) && (
        <p>
          {[osMap.postalCode, osMap.city].filter(Boolean).join(' ')}
        </p>
      )}
    </section>
  )
}

export default ConferenceAddress
