const nombres = ["Daniel", "Pepe", "Antonio", "Marta", "Angel"]
const asignaturas = [
    {id:1 , nombre:"Gestion Empresas", dificultad:7},
    {id:2 , nombre:"Desarrollo Interfaces", dificultad:8},
    {id:3 , nombre:"Acceso a Datos", dificultad:7},
    {id:5 , nombre:"Digitalización", dificultad:2},
    {id:6 , nombre:"Afondamento", dificultad:4},
    {id:7 , nombre:"Programación Multimedia", dificultad:9},
    {id:10 , nombre:"PSP", dificultad:6},
    {id:11 , nombre:"Inglés", dificultad:3},
    {id:22 , nombre:"IPE II", dificultad:1}
]

function Profesores(){
    return (
        <>
            <h2>Lista de profesores</h2>
            <ul>
                {nombres.map((nombre) => <li key={nombre}>{nombre}</li>)}
            </ul>
            <br></br>
            <h2>Lista de asignaturas</h2>
            <ul>
                {asignaturas.map((asig) => 
                    <li key={asig.id} className={asig.dificultad<5 ? "text-red-500":"text-green-500"}>
                        {asig.nombre} ({asig.dificultad})
                    </li>)}
            </ul>
        </>
    )
}

export default function Eje11(){
    return <Profesores/>
}