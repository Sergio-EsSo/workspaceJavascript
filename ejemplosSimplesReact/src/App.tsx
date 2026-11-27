import { Link, Route, Routes } from 'react-router'
import './App.css'
import {Alumno} from './components/Alumno'
import Productos from './pages/Productos'
import Contactos from './pages/Contacto'

function App() {

  return (
    <>
      <nav>
        <Link to='/pro'>Productos</Link>
        <Link to='/cont'>Contactos</Link>
      </nav>
      <main>
        <h1 className="text-blue-700!">Hola mundo</h1>
        <Alumno nombre="Felipe" partido="VOX" />
      </main>
      <Routes>
        <Route path='/pro' element={<Productos/>}/>
        <Route path='/cont' element={<Contactos/>}/>
      </Routes>
    </>
  )
}

export default App