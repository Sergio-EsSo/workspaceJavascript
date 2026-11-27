interface AlumnoProps{
    nombre: string,
    partido: string
}

export function Alumno({nombre, partido}: AlumnoProps){
    return <div>
        <h2>Soy... ESPAÑOL</h2>
        <p>Me llamo {nombre}</p>
        <p>Y voto a {partido}!!</p>
    </div>
}