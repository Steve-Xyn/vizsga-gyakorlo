import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Navigation } from './components/Navigation'
import { AddPlanetPage } from './pages/AddPlanetPage'
import { DeletePlanetPage } from './pages/DeletePlanetPage'
import { HomePage } from './pages/HomePage'
import { PlanetsPage } from './pages/PlanetsPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bolygok" element={<PlanetsPage />} />
            <Route path="/hozzaadas" element={<AddPlanetPage />} />
            <Route path="/bolygotorles" element={<DeletePlanetPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="site-footer">Naprendszer · Vizsgagyakorló</footer>
      </div>
    </BrowserRouter>
  )
}
export default App
