import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import type { NewPlanet, PlanetType } from '../models/planet'
import { savePlanetImage } from '../models/planet'
import { createPlanet, getTypes } from '../services/api'

type FormValues = Record<'neve' | 'tipus_id' | 'tomeg' | 'egyenlitori_sugar' | 'holdak_szama' | 'nap_tavolsag' | 'fold_tavolsag' | 'leiras' | 'url', string>
const initialValues: FormValues = { neve: '', tipus_id: '', tomeg: '', egyenlitori_sugar: '', holdak_szama: '0', nap_tavolsag: '', fold_tavolsag: '', leiras: '', url: '' }

export function AddPlanetPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState<FormValues>(initialValues)
  const [types, setTypes] = useState<PlanetType[]>([])
  const [typesLoading, setTypesLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    let active = true
    getTypes().then(data => { if (active) setTypes(data) })
      .catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : 'Nem sikerült betölteni a típusokat.') })
      .finally(() => { if (active) setTypesLoading(false) })
    return () => { active = false }
  }, [])

  function update(field: keyof FormValues, value: string) {
    setValues(current => ({ ...current, [field]: value }))
    setError('')
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    const name = values.neve.trim()
    if (!name) { setError('A név megadása kötelező.'); return }
    if (!values.tipus_id) { setError('Válassz bolygótípust!'); return }
    if (values.url && !/^https?:\/\//i.test(values.url)) { setError('A fénykép linkjének http:// vagy https:// címmel kell kezdődnie.'); return }

    const payload: NewPlanet = {
      neve: name,
      tipus_id: Number(values.tipus_id),
      tomeg: Number(values.tomeg),
      egyenlitori_sugar: Number(values.egyenlitori_sugar),
      holdak_szama: Number(values.holdak_szama),
      nap_tavolsag: Number(values.nap_tavolsag),
      fold_tavolsag: Number(values.fold_tavolsag),
      leiras: values.leiras.trim(),
      ...(values.url.trim() ? { url: values.url.trim() } : {}),
    }
    const numbers = [payload.tomeg, payload.egyenlitori_sugar, payload.holdak_szama, payload.nap_tavolsag, payload.fold_tavolsag]
    if (numbers.some(value => !Number.isFinite(value) || value < 0) || !Number.isInteger(payload.holdak_szama)) {
      setError('A numerikus adatok nemnegatív számok legyenek; a holdak száma egész szám.'); return
    }
    setSubmitting(true)
    try {
      await createPlanet(payload)
      if (payload.url) savePlanetImage(name, payload.url)
      navigate('/bolygok', { state: { success: `${name} sikeresen hozzáadva.` } })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Nem sikerült rögzíteni a bolygót.')
    } finally { setSubmitting(false) }
  }

  return (
    <section className="page-section" aria-labelledby="add-title">
      <div className="page-heading"><p className="eyebrow eyebrow-dark">ÚJ ÉGITEST</p><h1 id="add-title">Új égitest rögzítése</h1><p>Töltsd ki a bolygó adatait, majd kattints a Feltöltés gombra.</p></div>
      <form className="form-panel mx-auto" onSubmit={event => void submit(event)}>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        <div className="mb-3">
          <label htmlFor="tipus" className="form-label">Égitest típusa</label>
          <select id="tipus" className="form-select" value={values.tipus_id} onChange={event => update('tipus_id', event.target.value)} required disabled={typesLoading || types.length === 0}>
            <option value="">{typesLoading ? 'Típusok betöltése…' : 'Kérem válasszon'}</option>
            {types.map(type => <option key={type.tipus_id} value={type.tipus_id}>{type.tipus_neve}</option>)}
          </select>
        </div>
        <div className="mb-3"><label className="form-label" htmlFor="neve">Az égitest neve</label><input id="neve" type="text" className="form-control" value={values.neve} onChange={event => update('neve', event.target.value)} required maxLength={255} /></div>
        <div className="row g-3">
          <div className="col-sm-6"><label className="form-label" htmlFor="tomeg">Tömege (Föld = 1)</label><input id="tomeg" type="number" min="0" step="any" className="form-control" value={values.tomeg} onChange={event => update('tomeg', event.target.value)} required /></div>
          <div className="col-sm-6"><label className="form-label" htmlFor="sugar">Egyenlítői sugara (Föld = 1)</label><input id="sugar" type="number" min="0" step="any" className="form-control" value={values.egyenlitori_sugar} onChange={event => update('egyenlitori_sugar', event.target.value)} required /></div>
          <div className="col-sm-6"><label className="form-label" htmlFor="holdak">Holdak száma</label><input id="holdak" type="number" min="0" step="1" className="form-control" value={values.holdak_szama} onChange={event => update('holdak_szama', event.target.value)} required /></div>
          <div className="col-sm-6"><label className="form-label" htmlFor="naptav">Távolsága a Naptól (AU)</label><input id="naptav" type="number" min="0" step="any" className="form-control" value={values.nap_tavolsag} onChange={event => update('nap_tavolsag', event.target.value)} required /></div>
          <div className="col-sm-6"><label className="form-label" htmlFor="foldtav">Távolsága a Földtől (AU)</label><input id="foldtav" type="number" min="0" step="any" className="form-control" value={values.fold_tavolsag} onChange={event => update('fold_tavolsag', event.target.value)} required /></div>
          <div className="col-sm-6"><label className="form-label" htmlFor="url">A bolygóról készült fénykép linkje</label><input id="url" type="url" placeholder="https://…" className="form-control" value={values.url} onChange={event => update('url', event.target.value)} /></div>
        </div>
        <div className="mt-3 mb-4"><label className="form-label" htmlFor="leiras">Főbb tudnivalók az égitestről</label><textarea id="leiras" className="form-control" rows={4} value={values.leiras} onChange={event => update('leiras', event.target.value)} required /></div>
        <p className="form-hint">Az AU csillagászati egység; 1 AU = 149 597 870,7 km. A kép URL-je a jelenlegi backend mellett ebben a böngészőben marad meg.</p>
        <div className="text-center"><button className="btn btn-primary px-5" type="submit" disabled={submitting || typesLoading || !types.length}>{submitting ? 'Mentés…' : 'Feltöltés'}</button></div>
      </form>
    </section>
  )
}
