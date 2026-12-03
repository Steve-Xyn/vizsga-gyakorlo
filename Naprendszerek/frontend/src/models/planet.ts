export interface Planet {
  bolygo_id: number
  neve: string
  tipus_id: number
  tipus_neve?: string
  tomeg: number | string
  egyenlitori_sugar: number | string
  holdak_szama: number | string
  nap_tavolsag: number | string
  fold_tavolsag: number | string
  leiras: string
  url?: string | null
}

export interface PlanetType {
  tipus_id: number
  tipus_neve: string
}

export interface NewPlanet {
  neve: string
  tipus_id: number
  tomeg: number
  egyenlitori_sugar: number
  holdak_szama: number
  nap_tavolsag: number
  fold_tavolsag: number
  leiras: string
  url?: string
}

export const PLANET_IMAGES: Record<string, string> = {
  'merkúr': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Mercury_in_true_color.jpg/600px-Mercury_in_true_color.jpg',
  'vénusz': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Venus-real_color.jpg/600px-Venus-real_color.jpg',
  'föld': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/The_Blue_Marble_%28remastered%29.jpg/600px-The_Blue_Marble_%28remastered%29.jpg',
  'mars': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OSIRIS_Mars_true_color.jpg/600px-OSIRIS_Mars_true_color.jpg',
  'jupiter': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Jupiter.jpg/600px-Jupiter.jpg',
  'szaturnusz': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/600px-Saturn_during_Equinox.jpg',
  'uránusz': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Uranus2.jpg/600px-Uranus2.jpg',
  'neptunusz': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Neptune_Full.jpg/600px-Neptune_Full.jpg',
  'pluto': 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Pluto_in_True_Color_-_High-Res.jpg',
  'erisz': 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Eris_and_dysnomia2.jpg',
}

const IMAGE_STORAGE_KEY = 'naprendszer-planet-images'

function getSavedImages(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(IMAGE_STORAGE_KEY) || '{}') as Record<string, string>
  } catch {
    return {}
  }
}

export function savePlanetImage(name: string, url: string): void {
  if (!url || !/^https?:\/\//i.test(url)) return
  try {
    localStorage.setItem(IMAGE_STORAGE_KEY, JSON.stringify({ ...getSavedImages(), [name.trim().toLocaleLowerCase('hu')]: url }))
  } catch {
    // A helyi tárolás opcionális, a bolygó mentését nem akadályozhatja.
  }
}

export function planetImage(planet: Planet): string | undefined {
  const key = planet.neve.trim().toLocaleLowerCase('hu')
  const url = planet.url || getSavedImages()[key] || PLANET_IMAGES[key]
  return url && /^https?:\/\//i.test(url) ? url : undefined
}

export const formatValue = (value: number | string): string =>
  String(value).replace('.', ',')

// A PDF mintája 1 AU ~ 1 nap egyszerűsítést alkalmaz.
// Ez a vizsgafeladat szerinti becslés, nem a valódi fénysebességű utazási idő.
export function estimatedJourney(distance: number | string): string {
  const days = Number(distance)
  if (!Number.isFinite(days) || days < 0) return 'Nem számítható ki az utazási idő.'
  if (days === 0) return 'Már a Földön vagy!'
  if (days < 1) return 'Kevesebb mint 1 nap kellene.'
  return `Körülbelül ${new Intl.NumberFormat('hu-HU', { maximumFractionDigits: 2 }).format(days)} nap kellene.`
}
