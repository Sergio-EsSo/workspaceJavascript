class Persona{
    constructor(nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
    }
}

class Alumno extends Persona{
    static maxAlumnos = 7
    #notaDefecto = 4
    constructor(nombre, edad, nota){
        super(nombre, edad)
        this.nota = nota + this.#notaDefecto
    }
}

let estudiante1 = new Alumno("Pedrito", 25, 7)
let estudiante2 = new Alumno("Rosita", 25, 7)

estudiante1.maxAlumnos = 55
estudiante1.nota

console.log(estudiante2.maxAlumnos)

console.log(estudiante1 instanceof Alumno)
console.log(estudiante1 instanceof Persona)
console.log(estudiante1 instanceof Array)
console.log(estudiante1 instanceof Object)