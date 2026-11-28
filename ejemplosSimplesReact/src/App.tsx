import { Link, Route, Routes } from 'react-router'
import './App.css'
import { Alumno } from './components/Alumno'
import Productos from './pages/Productos'
import Contactos from './pages/Contacto'
import FrenteAmplio from './pages/FrenteAmplio'
import PartidoPopular from './pages/PartidoPopular'
import PSOE from './pages/PSOE'
import Vox from './pages/Vox'

function App() {
  return (
    <>
      <nav className="flex gap-4 p-4 justify-center">
        <Link to='/pro'>Productos</Link>
        <Link to='/cont'>Contactos</Link>
        <Link to='/fa'>Frente Amplio</Link>
        <Link to='/pp'>Partido Popular</Link>
        <Link to='/psoe'>PSOE</Link>
        <Link to='/vox'>Vox</Link>
      </nav>

      <main>
        <h1 className="text-amber-300!">Hola mundo</h1>
        <Alumno nombre="Sergio" partido="[TBA]" />
      </main>

      <Routes>
        <Route path='/pro' element={<Productos />} />
        <Route path='/cont' element={<Contactos />} />
        <Route path='/fa' element={<FrenteAmplio />} />
        <Route path='/pp' element={<PartidoPopular />} />
        <Route path='/psoe' element={<PSOE />} />
        <Route path='/vox' element={<Vox />} />
      </Routes>
    </>
  )
}

export default App