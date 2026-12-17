export const API_URL = 'http://localhost:4555'

export async function getConferences() {
  try {
    const response = await fetch(`${API_URL}/conferences`)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Impossible de charger les conférences.')
    }

    return data
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Le serveur est injoignable. Vérifiez que Docker est lancé.")
    }

    throw error
  }
}
