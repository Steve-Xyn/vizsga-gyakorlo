import { useState } from 'react'
import { estimatedJourney, formatValue, planetImage } from '../models/planet'
import type { Planet } from '../models/planet'

export function PlanetCard({ planet }: { planet: Planet }) {
  const [showJourney, setShowJourney] = useState(false)
  const [imageBroken, setImageBroken] = useState(false)
  const image = planetImage(planet)

  return (
    <article className="card planet-card h-100">
      <div className="card-header planet-card-header">
        <strong>{planet.neve}</strong>
        <span>{planet.tipus_neve || `Típus: ${planet.tipus_id}`}</span>
      </div>
      <div className="card-body planet-card-body">
        <dl className="planet-facts">
          <div><dt>Tömege:</dt><dd>{formatValue(planet.tomeg)}</dd></div>
          <div><dt>Egyenlítői sugara:</dt><dd>{formatValue(planet.egyenlitori_sugar)}</dd></div>
          <div><dt>Átlagtávolsága a Naptól:</dt><dd>{formatValue(planet.nap_tavolsag)} AU</dd></div>
          <div><dt>Holdak száma:</dt><dd>{formatValue(planet.holdak_szama)}</dd></div>
          <div><dt>Távolsága a Földtől:</dt><dd>{formatValue(planet.fold_tavolsag)} AU</dd></div>
        </dl>
        <p className="planet-description"><strong>Legfontosabbak róla:</strong> {planet.leiras}</p>
      </div>
      <div className="planet-image-wrap">
        {image && !imageBroken ? (
          <img className="card-img-bottom planet-image" src={image} alt={`${planet.neve} képe`} loading="lazy" onError={() => setImageBroken(true)} />
        ) : (
          <div className="planet-image-placeholder" role="img" aria-label={`${planet.neve} – nem érhető el kép`}>🪐</div>
        )}
      </div>
      <div className="card-footer planet-card-footer">
        <button type="button" className="btn btn-outline-secondary w-100" onClick={() => setShowJourney(value => !value)} aria-expanded={showJourney}>
          Az odautazáshoz szükséges idő
        </button>
        {showJourney && <p className="journey-result" role="status">{estimatedJourney(planet.fold_tavolsag)}<small>A feladat egyszerűsített, 1 AU ≈ 1 nap becslése szerint.</small></p>}
      </div>
    </article>
  )
}
