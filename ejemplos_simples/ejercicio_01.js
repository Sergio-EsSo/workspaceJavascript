//crea un array de alumnos
//cada alumno (objeto) tiene nombre y nota

let alumnos = [
    {nombre: 'Juan', nota: 5},
    {nombre: 'Jose', nota: 4},
    {nombre: 'Ana', nota: 2}
]

alumnos.push({nombre: 'Roberto', nota: 2.5})

console.log(alumnos.at(2).nota)

console.log(alumnos.length)

console.log(numeroAprobados(alumnos))

function numeroAprobados(alumnos){
    let contador = 0
    for(let alumno of alumnos){
        if(alumno.nota >= 5){
            contador++
        }
    }
    return contador
}

//programacion declarativa
console.log(alumnos.filter(a => a.nota >= 5).length)

//calcula la nota media de los alumnos
//crea una funciona que admita un array de alumnos y devuelva su nota media
function notaMedia(alumnos){
    let suma = 0
    for(let alumno of alumnos){
        suma += alumno.nota
    }
    return suma / alumnos.length
}
console.log(notaMedia(alumnos))

//Programacion declarativa
const media = alumnos.reduce((total, alumno) => total + alumno.nota, 0)
/ alumnos.length
console.log(media)