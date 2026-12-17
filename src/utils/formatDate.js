export function formatDate(date) {
  // Intl.DateTimeFormat affiche la date dans le format français complet.
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date(date))
}

export function formatDateForApi(dateTimeLocal) {
  if (!dateTimeLocal) {
    return ''
  }

  const date = new Date(dateTimeLocal)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')

  // getTimezoneOffset fournit le décalage local pour construire l'offset ISO.
  const offsetMinutes = -date.getTimezoneOffset()
  const offsetSign = offsetMinutes >= 0 ? '+' : '-'
  const absoluteOffset = Math.abs(offsetMinutes)
  const offsetHours = String(
    Math.floor(absoluteOffset / 60),
  ).padStart(2, '0')
  const offsetRemainder = String(
    absoluteOffset % 60,
  ).padStart(2, '0')

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${offsetSign}${offsetHours}:${offsetRemainder}`
}
