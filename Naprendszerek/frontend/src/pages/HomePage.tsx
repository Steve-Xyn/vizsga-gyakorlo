import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <section className="start" aria-labelledby="home-title">
      <h1 id="home-title">A naprendszer bolygói</h1>
      <div className="row home-actions g-3">
        <div className="col-12 col-sm-6">
          <Link className="btn btn-secondary home-btn" to="/bolygotorles">
            Égitestek törlése
          </Link>
        </div>
        <div className="col-12 col-sm-6">
          <Link className="btn btn-secondary home-btn" to="/hozzaadas">
            Új bolygó rögzítése
          </Link>
        </div>
      </div>
    </section>
  )
}
