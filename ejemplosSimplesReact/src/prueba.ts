// eslint-disable-next-line no-useless-assignment
let edad: number = 20

const nombre: string = 'Manolo'

edad = 50
console.log(edad)
console.log(nombre)

const numeros: number[] = [1,2,3,4,5]
console.log(numeros)

const nombres: string[] = ["Maria", "Carlos", "Pepe"]
console.log(nombres)

const persona: [string, boolean, number] = ["Manolo", true, 20]
console.log(persona)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const valor: any = "esto es una frase"
console.log(valor)

const valorDesconocido: unknown = 20
console.log(valorDesconocido)

function suma(a: number, b: number): number{
    return a+b
}
console.log(suma(1, 3))

function saludar(): void{
    console.log("Hola")
}
saludar()

function error(mensaje: string): never{
    throw new Error(mensaje)
}
error("Esto es un error")

const valorNulo: null = null
const valorIndefinido: undefined = undefined

console.log(valorNulo)
console.log(valorIndefinido)

// Altura ya es de tipo number por inferencia de tipos
const altura = 190
console.log(altura)

function restar(a: number, b: number){
    return a-b
}
console.log(restar(10, 1))

const clavePrimaria: string|number = "_01"
console.log(clavePrimaria)

const estadoCivil: "casado"|"soltero"|"viudo"|"divorciado" = "casado"
console.log(estadoCivil)

function saludar2(nombre: string, apodo?: string){
    if(apodo){
        return `Hola ${nombre} (${apodo})!`
    }else{
        return `Hola ${nombre}!`
    }
}
console.log(saludar2("Francisco"))
console.log(saludar2("Ismael", "Isma"))

function prueba(num: number){
    if(num===3){
        return "TRES"
    } else{
        return "Numero distinto"
    }
}
console.log(prueba(3))
console.log(prueba(1))

// infiere si el valor del return es implicito
function isEven(num: number){
    return num % 2 === 0
}
console.log(isEven(6))
console.log(isEven(23))

// sobrecarga
function combinar(a: number, b: number): number;
function combinar(a: string, b: string): string;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function combinar(a: any, b: any): any{
    if(typeof a === "number" && typeof b === "number"){
        return a+b
    }
    if(typeof a === "string" && typeof b === "string"){
        return a+" "+b
    }
}
console.log(combinar(1,2))
console.log(combinar("Casa", "Paredes"))

// objeto
const persona1: {nombre: string, edad: number, genero?: string} = {
    nombre: "Juan",
    edad: 20,
    genero: "Masculino"
}
console.log(persona1)

interface Mascota{
    nombre: string,
    edad: number,
    especie: "Perro"|"Gato"|"Pajaro",
    raza?: string,
    saltar(cm: number): void
}

const mascota: Mascota = {
    nombre: "Pipo",
    edad: 7,
    especie: "Perro",
    raza: "Mastin",
    saltar: (cm: number) => console.log("Salto "+cm+" centimetros")
}
console.log(mascota.nombre)
mascota.saltar(100)

class Vehiculo{

}

class Moto extends Vehiculo{
    public cilindrada: number
    private marca: string
    protected gasolina?: number

    constructor(marca: string, rd?: number){
        super()
        this.cilindrada = 125
        this.marca = marca
        this.gasolina = rd
    }
    public acelerar(): void{
        console.log("Acelero...")
    }
}
const miMoto = new Moto("Honda")
console.log(miMoto)

interface Volador{
    volar(): void
}
interface Fumador{
    fumar(): void
}
interface Morible{
    morir(): void
}

abstract class Animal implements Morible{
    abstract morir(): void
}

class Gaviota extends Animal implements Volador, Morible{
    volar(){
        console.log("Vuelo...")
    }
    morir(){
        console.log("Muere cayendo desde muy alto")
    }
}
console.log(new Gaviota())

function matar(cosa: Animal){
    cosa.morir()
}
matar(new Gaviota())

interface Usuario{
    nombre: string,
    edad: number
}
interface Empleado{
    salario: number,
    puesto: string
}
type UsuarioEmpleado = Usuario & Empleado

const jose: UsuarioEmpleado = {
    nombre: "Jose",
    edad: 20,
    salario: 2000,
    puesto: "Admin"
}
console.log(jose)

interface Personal{
    id: number, 
    nombre: string,
    edad: number
}

const personaHospital: Partial<Personal> ={
    nombre: "Maria",
    edad: 30
}
personaHospital.nombre = "Mary"
console.log(personaHospital)

const personaHospital2: Readonly<Personal> ={
    id: 33,
    nombre: "Jose",
    edad: 30
}
personaHospital2.nombre = "Pepe"
console.log(personaHospital2)

const personaHospital3: Pick<Personal, "nombre"> ={ //obligatorio usar este campo, y ninguno mas
    nombre: "Antonio"
}
console.log(personaHospital3)

const personaHospital4: Omit<Personal, "edad"> ={ //no usar este campo
    id: 5,
    nombre: "Loreto"
}
console.log(personaHospital4)

// ? <-- optional chaining
interface Producto{
    nombre: string,
    precio: number,
    direccion?: {
        ciudad: string
    }
}
const producto: Producto = {
    nombre: "Ratón",
    precio: 30,
    /*direccion: {
        ciudad: "Vigo"
    }*/
}
console.log(producto.direccion?.ciudad)

//?? <-- nullish coalescing

const apellidos = null
/*
if(apellidos === null){
    console.log("Sin apellido")
}else{
    console.log("Apellido: "+apellidos)
}
*/
//comprueba si es null o undefined
console.log("Tu apellidos es: "+ (apellidos ?? "anonimo"))

//comprueba si es nullish (0, false, "", NaN, null, undefined)
console.log("Tu apellido es: "+(apellidos || "anonimo"))

interface Direccion{
    calle: string,
    portal: number
}
interface Alumno{
    nombre: string,
    apellidos: string,
    notas: [number, number, number],
    direccion?: Direccion,
    rol: "Admin" | "User"
}

const alumnoManuel: Partial<Alumno> = {
    nombre: "Manuel",
    apellidos: "Cespedes",
    notas: [4,8,2],
    rol: "Admin"
}

//Tipa correctamente el alumno. Tiene nombre, apellidos, notasMedias
//Tiene datos de dodne vive (ciudad, calle, estado) es opcional
//Tiene rol (que puede ser Admin, User)
//muestra pora pantalla la ciudad en la que vive ese alumno
//en caso de no tener ciudad establecida, muestra "Desconocido"
//guarda sus 3 notas en 3 variables llamadas nota1, nota2 y nota3

console.log(alumnoManuel.direccion?.calle ?? "Desconocido")
console.log()