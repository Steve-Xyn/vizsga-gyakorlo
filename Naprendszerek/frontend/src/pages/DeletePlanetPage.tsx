import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Planet } from '../models/planet'
import { deletePlanet, getPlanets } from '../services/api'

export function DeletePlanetPage() {
  const navigate = useNavigate()
  const [planets, setPlanets] = useState<Planet[]>([])
  const [selectedId, setSelectedId] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [confirming, setConfirming] = useState(false)
  const selected = planets.find(planet => String(planet.bolygo_id) === selectedId)

  useEffect(() => {
    let active = true
    getPlanets().then(data => { if (active) setPlanets(data) })
      .catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : 'Nem sikerült lekérni a bolygókat.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  async function remove() {
    if (!selected || submitting) return
    setSubmitting(true)
    setError('')
    try {
      await deletePlanet(selected.bolygo_id)
      navigate('/bolygok', { state: { success: `${selected.neve} sikeresen törölve.` } })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Nem sikerült törölni az égitestet.')
      setConfirming(false)
    } finally { setSubmitting(false) }
  }

  return (
    <section className="page-section" aria-labelledby="delete-title">
      <div className="page-heading"><p className="eyebrow eyebrow-dark">ADATKEZELÉS</p><h1 id="delete-title">Égitest törlése</h1><p>Válaszd ki az eltávolítandó bolygót. A törlés az adatbázisból is eltávolítja.</p></div>
      <div className="form-panel mx-auto">
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        <label className="form-label" htmlFor="torlendo">Az égitest neve</label>
        <select id="torlendo" className="form-select mb-4" value={selectedId} onChange={event => { setSelectedId(event.target.value); setConfirming(false) }} disabled={loading || submitting || planets.length === 0}>
          <option value="">{loading ? 'Bolygók betöltése…' : 'Válassz egy égitestet'}</option>
          {planets.map(planet => <option key={planet.bolygo_id} value={planet.bolygo_id}>{planet.neve} (ID: {planet.bolygo_id})</option>)}
        </select>
        {!loading && planets.length === 0 && !error && <p>Jelenleg nincs törölhető bolygó.</p>}
        {confirming && selected && <div className="alert alert-warning" role="alert">Biztosan törlöd <strong>{selected.neve}</strong> bolygót? A művelet nem vonható vissza.</div>}
        <div className="d-flex flex-wrap justify-content-center gap-2">
          {!confirming ? (
            <button type="button" className="btn btn-danger px-5" disabled={!selected || loading || submitting} onClick={() => setConfirming(true)}>Törlés</button>
          ) : (
            <>
              <button type="button" className="btn btn-danger" disabled={submitting} onClick={() => void remove()}>{submitting ? 'Törlés…' : 'Igen, törlöm'}</button>
              <button type="button" className="btn btn-outline-secondary" disabled={submitting} onClick={() => setConfirming(false)}>Mégse</button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
