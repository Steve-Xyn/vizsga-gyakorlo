import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Kezdőoldal', end: true },
  { to: '/bolygok', label: 'A naprendszer égitestjei' },
  { to: '/hozzaadas', label: 'Új égitest feltöltése' },
  { to: '/bolygotorles', label: 'Égitest törlése' },
]

export function Navigation() {
  const [opened, setOpened] = useState(false)

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-md site-nav" aria-label="Fő navigáció">
        <div className="container-fluid nav-content">
          <NavLink to="/" className="navbar-brand brand" onClick={() => setOpened(false)}>
            <span className="brand-icon" aria-hidden="true">☀</span> Naprendszer
          </NavLink>
          <button
            type="button"
            className="navbar-toggler"
            aria-label="Menü megnyitása"
            aria-controls="main-navigation"
            aria-expanded={opened}
            onClick={() => setOpened(value => !value)}
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className={`collapse navbar-collapse ${opened ? 'show' : ''}`} id="main-navigation">
            <ul className="navbar-nav mx-auto mb-2 mb-md-0 nav-links">
              {navLinks.map(link => (
                <li className="nav-item" key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setOpened(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
