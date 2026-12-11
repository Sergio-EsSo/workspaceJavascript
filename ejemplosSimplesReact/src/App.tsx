import { Link, Route, Routes } from 'react-router'
import './App.css'
import { Alumno } from './components/Alumno'
import Productos from './pages/Productos'
import Contactos from './pages/Contacto'
import FrenteAmplio from './pages/FrenteAmplio'
import PartidoPopular from './pages/PartidoPopular'
import PSOE from './pages/PSOE'
import Vox from './pages/Vox'
import Eje08 from './pages/Eje08'
import Eje09 from './pages/Eje09'
import Eje10 from './pages/Eje10'
import Eje11 from './pages/Eje11'
import Eje12 from './pages/Eje12'
import Eje13 from './pages/Eje13'
import Ejem13 from './pages/Ejem13'
import DetectarInactividad from './components/DetectorInactivitad'
import Eje14 from './pages/Eje14'
import Eje15 from './pages/Eje15'
import { DetectarConectividad } from './components/Conectividad'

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
        <Link to='/Eje08'>Ej08</Link>
        <Link to='/Eje09'>Ej09</Link>
        <Link to='/Eje10'>Eje10</Link>
        <Link to='/Eje11'>Eje11</Link>
        <Link to='/Eje12'>Eje12</Link>
        <Link to='/Eje13'>Eje13</Link>
        <Link to='/Ejem13'>Ej13</Link>
        <Link to='/Eje14'>Ej14</Link>
        <Link to='/Eje15/33'>Ej15</Link>
      </nav>

      <main>
        <h1 className="text-amber-300!">Hola mundo</h1>
        <Alumno nombre="Sergio" partido="[TBA]" />
        <DetectarInactividad />
        <DetectarConectividad />
        <br></br>
      </main>

      <Routes>
        <Route path='/pro' element={<Productos />} />
        <Route path='/cont' element={<Contactos />} />
        <Route path='/fa' element={<FrenteAmplio />} />
        <Route path='/pp' element={<PartidoPopular />} />
        <Route path='/psoe' element={<PSOE />} />
        <Route path='/vox' element={<Vox />} />
        <Route path='/Eje08' element={<Eje08 />} />
        <Route path='/Eje09' element={<Eje09 />}/>
        <Route path='/Eje10' element={<Eje10 />}/>
        <Route path='/Eje11' element={<Eje11 />}/>
        <Route path='/Eje12' element={<Eje12 />}/>
        <Route path='/Eje13' element={<Eje13 />}/>
        <Route path='/Ejem13' element={<Ejem13 />}/>
        <Route path='/Eje14' element={<Eje14 />}/>
        <Route path='/Eje15/:id' element={<Eje15 />}/>
        <Route path="*" element={<p>Pagina no encontrada</p>} />
      </Routes>
    </>
  )
}

export default App