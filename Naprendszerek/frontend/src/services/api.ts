import type { NewPlanet, Planet, PlanetType } from '../models/planet'

// Dev módban a Vite proxy továbbítja a /api kéréseket a localhost:5000 backend felé.
// Éles telepítéskor a VITE_API_BASE_URL változóval átállítható a backend URL-je.
const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

function errorMessage(data: unknown, status: number): string {
  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>
    const value = record.error || record.message
    if (typeof value === 'string' && value.trim()) return value
  }
  if (status === 404) return 'A megadott bolygó nem található.'
  return `A kérés sikertelen (${status}).`
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    })
  } catch {
    throw new Error('Nem sikerült kapcsolódni a backendhez. Ellenőrizd, hogy fut-e a szerver az 5000-es porton.')
  }

  const text = await response.text()
  let data: unknown = null
  if (text) {
    try { data = JSON.parse(text) as unknown } catch { data = text }
  }
  if (!response.ok) throw new Error(errorMessage(data, response.status))
  return data as T
}

export const getPlanets = () => request<Planet[]>('/bolygok')
export const getTypes = () => request<PlanetType[]>('/tipusok')
export const createPlanet = (planet: NewPlanet) => request<{ id: number; message: string }>('/ujbolygo', {
  method: 'POST',
  body: JSON.stringify(planet),
})
export const deletePlanet = (id: number) => request<{ message: string }>(`/torles/${id}`, {
  method: 'DELETE',
})
