import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <section className="start" aria-labelledby="home-title">
      <div className="start-content">
        <p className="eyebrow">FEDEZD FEL A VILÁGEGYETEMET</p>
        <h1 id="home-title">A naprendszer bolygói</h1>
        <p className="home-description">Ismerd meg a Naprendszer égitestjeit, nézd meg az adataikat, és kezeld a bolygók listáját.</p>
      </div>
      <div className="row home-actions g-3">
        <div className="col-12 col-sm-6"><Link className="btn btn-light home-btn" to="/bolygotorles">Égitestek törlése</Link></div>
        <div className="col-12 col-sm-6"><Link className="btn btn-light home-btn" to="/hozzaadas">Új bolygó rögzítése</Link></div>
      </div>
      <Link to="/bolygok" className="view-planets-link">A bolygók megtekintése <span aria-hidden="true">→</span></Link>
    </section>
  )
}
