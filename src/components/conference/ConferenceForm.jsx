import { useEffect, useState } from 'react'
import { formatDateForApi } from '../../utils/formatDate.js'
import './ConferenceForm.css'

const emptyConference = {
  title: '',
  date: '',
  description: '',
  content: '',
  img: '',
  duration: '',
  addressl1: '',
  addressl2: '',
  postalCode: '',
  city: '',
  coordinates: '',
  mainColor: '#005470',
  secondColor: '#0092a3',
  speakers: [{ id: crypto.randomUUID(), firstname: '', lastname: '' }],
}

function ConferenceForm({ conference, onSave, loading, error }) {
  const [form, setForm] = useState(emptyConference)

  useEffect(() => {
    if (conference) {
      setForm({
        title: conference.title || '',
        date: conference.date ? conference.date.slice(0, 16) : '',
        description: conference.description || '',
        content: conference.content || '',
        img: conference.img || '',
        duration: conference.duration || '',
        addressl1: conference.osMap?.addressl1 || '',
        addressl2: conference.osMap?.addressl2 || '',
        postalCode: conference.osMap?.postalCode || '',
        city: conference.osMap?.city || '',
        coordinates: conference.osMap?.coordinates?.join(', ') || '',
        mainColor: conference.design?.mainColor || '#005470',
        secondColor: conference.design?.secondColor || '#0092a3',
        speakers: conference.speakers?.length
          ? conference.speakers.map((speaker) => ({
              id: crypto.randomUUID(),
              firstname: speaker.firstname,
              lastname: speaker.lastname,
            }))
          : [{ id: crypto.randomUUID(), firstname: '', lastname: '' }],
      })
    } else {
      setForm(emptyConference)
    }
  }, [conference])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  function handleSpeakerChange(index, field, value) {
    setForm((previous) => ({
      ...previous,
      speakers: previous.speakers.map((speaker, speakerIndex) =>
        speakerIndex === index
          ? { ...speaker, [field]: value }
          : speaker,
      ),
    }))
  }

  function addSpeaker() {
    setForm((previous) => ({
      ...previous,
      speakers: [
        ...previous.speakers,
        // randomUUID donne une identité stable même après retrait d'un intervenant.
        { id: crypto.randomUUID(), firstname: '', lastname: '' },
      ],
    }))
  }

  function removeSpeaker(index) {
    setForm((previous) => ({
      ...previous,
      speakers: previous.speakers.filter(
        (_, speakerIndex) => speakerIndex !== index,
      ),
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const coordinates = form.coordinates
      ? form.coordinates
          .split(',')
          .map((coordinate) => Number(coordinate.trim()))
          .filter((coordinate) => !Number.isNaN(coordinate))
      : []

    const hasAddress =
      form.addressl1 ||
      form.addressl2 ||
      form.postalCode ||
      form.city ||
      coordinates.length > 0

    const conferenceData = {
      title: form.title,
      date: formatDateForApi(form.date),
      description: form.description,
      content: form.content,
      img: form.img,
      duration: form.duration,
      ...(hasAddress
        ? {
            osMap: {
              addressl1: form.addressl1,
              addressl2: form.addressl2,
              postalCode: form.postalCode,
              city: form.city,
              coordinates,
            },
          }
        : {}),
      speakers: form.speakers.map(({ firstname, lastname }) => ({
        firstname,
        lastname,
      })),
      design: {
        mainColor: form.mainColor,
        secondColor: form.secondColor,
      },
    }

    onSave(conferenceData)
  }

  function getFieldError(field) {
    if (!error?.details) {
      return null
    }

    const detail = error.details.find((item) =>
      field === 'speakers'
        ? item.field?.startsWith('speakers.')
        : item.field === field
    )

    return detail?.message
  }

  return (
    <form
      className="conference-form"
      aria-label="Formulaire de conférence"
      onSubmit={handleSubmit}
    >
      <label>
        Titre
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
        {getFieldError('title') && (
          <span className="field-error">{getFieldError('title')}</span>
        )}
      </label>

      <label>
        Date
        <input
          type="datetime-local"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        {getFieldError('date') && (
          <span className="field-error">{getFieldError('date')}</span>
        )}
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
        />
        {getFieldError('description') && (
          <span className="field-error">
            {getFieldError('description')}
          </span>
        )}
      </label>

      <label>
        Contenu
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          required
        />
        {getFieldError('content') && (
          <span className="field-error">{getFieldError('content')}</span>
        )}
      </label>

      <label>
        Image (URL)
        <input
          type="url"
          name="img"
          value={form.img}
          onChange={handleChange}
          required
        />
        {getFieldError('img') && (
          <span className="field-error">{getFieldError('img')}</span>
        )}
      </label>

      <label>
        Durée (heures)
        <input
          type="number"
          name="duration"
          value={form.duration}
          onChange={handleChange}
          min="0"
          step="0.5"
        />
        {getFieldError('duration') && (
          <span className="field-error">
            {getFieldError('duration')}
          </span>
        )}
      </label>

      <fieldset>
        <legend>Adresse</legend>
        <label>
          Adresse 1
          <input
            name="addressl1"
            value={form.addressl1}
            onChange={handleChange}
          />
          {getFieldError('osMap.addressl1') && (
            <span className="field-error">
              {getFieldError('osMap.addressl1')}
            </span>
          )}
        </label>
        <label>
          Adresse 2
          <input
            name="addressl2"
            value={form.addressl2}
            onChange={handleChange}
          />
          {getFieldError('osMap.addressl2') && (
            <span className="field-error">
              {getFieldError('osMap.addressl2')}
            </span>
          )}
        </label>
        <label>
          Code postal
          <input
            name="postalCode"
            value={form.postalCode}
            onChange={handleChange}
          />
          {getFieldError('osMap.postalCode') && (
            <span className="field-error">
              {getFieldError('osMap.postalCode')}
            </span>
          )}
        </label>
        <label>
          Ville
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
          />
          {getFieldError('osMap.city') && (
            <span className="field-error">
              {getFieldError('osMap.city')}
            </span>
          )}
        </label>
        <label>
          Coordonnées latitude, longitude
          <input
            name="coordinates"
            value={form.coordinates}
            onChange={handleChange}
            placeholder="48.69, 6.18"
          />
          {getFieldError('osMap.coordinates') && (
            <span className="field-error">
              {getFieldError('osMap.coordinates')}
            </span>
          )}
        </label>
      </fieldset>

      <fieldset>
        <legend>Couleurs</legend>
        <label>
          Couleur principale
          <input
            type="color"
            name="mainColor"
            value={form.mainColor}
            onChange={handleChange}
            required
          />
          {getFieldError('design.mainColor') && (
            <span className="field-error">
              {getFieldError('design.mainColor')}
            </span>
          )}
        </label>
        <label>
          Couleur secondaire
          <input
            type="color"
            name="secondColor"
            value={form.secondColor}
            onChange={handleChange}
            required
          />
          {getFieldError('design.secondColor') && (
            <span className="field-error">
              {getFieldError('design.secondColor')}
            </span>
          )}
        </label>
      </fieldset>

      <fieldset>
        <legend>Intervenants</legend>
        {form.speakers.map((speaker, index) => (
          <div className="speaker-row" key={speaker.id}>
            <label>
              Prénom
              <input
                value={speaker.firstname}
                onChange={(event) =>
                  handleSpeakerChange(
                    index,
                    'firstname',
                    event.target.value,
                  )
                }
                required
              />
            </label>
            <label>
              Nom
              <input
                value={speaker.lastname}
                onChange={(event) =>
                  handleSpeakerChange(
                    index,
                    'lastname',
                    event.target.value,
                  )
                }
                required
              />
            </label>
            {form.speakers.length > 1 && (
              <button
                type="button"
                onClick={() => removeSpeaker(index)}
              >
                Retirer
              </button>
            )}
          </div>
        ))}
        {getFieldError('speakers') && (
          <span className="field-error">
            {getFieldError('speakers')}
          </span>
        )}
        <button type="button" onClick={addSpeaker}>
          Ajouter un intervenant
        </button>
      </fieldset>

      {error?.message && !error.details?.length && (
        <p className="field-error" role="alert">
          {error.message}
        </p>
      )}

      <button type="submit" disabled={loading}>
        {loading
          ? 'Envoi...'
          : conference
            ? 'Modifier la conférence'
            : 'Créer la conférence'}
      </button>
    </form>
  )
}

export default ConferenceForm
