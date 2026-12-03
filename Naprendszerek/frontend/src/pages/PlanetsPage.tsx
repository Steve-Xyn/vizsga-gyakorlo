import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PlanetCard } from '../components/PlanetCard'
import type { Planet } from '../models/planet'
import { getPlanets } from '../services/api'

export function PlanetsPage() {
  const [planets, setPlanets] = useState<Planet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const location = useLocation()
  const success = (location.state as { success?: string } | null)?.success

  useEffect(() => {
    let active = true
    getPlanets()
      .then(data => { if (active) setPlanets(data) })
      .catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : 'Hiba történt a bolygók lekérésekor.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [attempt])

  function retry() {
    setError('')
    setLoading(true)
    setAttempt(value => value + 1)
  }

  return (
    <section className="page-section" aria-labelledby="planets-title">
      <div className="page-heading">
        <p className="eyebrow eyebrow-dark">NAPRENDSZER</p>
        <h1 id="planets-title">Égitestek listája</h1>
        <p>Az adatok a backend szerverről érkeznek. A bolygók jellemzői a Föld értékeihez viszonyítva szerepelnek.</p>
      </div>
      {success && <div className="alert alert-success" role="status">{success}</div>}
      {loading && <div className="state-panel" role="status">Bolygók betöltése…</div>}
      {error && <div className="alert alert-danger" role="alert">{error}<div className="mt-3"><button className="btn btn-outline-danger" onClick={retry}>Újrapróbálkozás</button></div></div>}
      {!loading && !error && (
        planets.length ? (
          <div className="row g-4 planet-grid">
            {planets.map(planet => <div key={planet.bolygo_id} className="col-12 col-md-6 col-lg-3"><PlanetCard planet={planet} /></div>)}
          </div>
        ) : <div className="state-panel"><p>Nincs még rögzített égitest.</p><Link className="btn btn-primary" to="/hozzaadas">Új bolygó hozzáadása</Link></div>
      )}
    </section>
  )
}
