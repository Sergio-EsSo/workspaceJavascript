let saludo = "hola"
let saludo2 = 'hola'
let saludo3 = `hola`

console.log(saludo)
console.log(saludo2)
console.log(saludo3)

let entero = 75
let decimal = 3.123
let negativo = -15

console.log(decimal)

let casada = true
casada = false

console.log(casada)

let cosa
console.log(cosa) //undefined

let estudiante = {
    nombre: "Manolo",
    apellido: "Cabezabolo",
    edad: 55,
    aprobado: true
}

//si fuera json
/*
{
    "nombre": "Manolo",
    "edad": 55,
    "aprobado": false
}
*/

//array
let enteros = [1,2,3,4]
let cosas = ["hola", false, 6, 234.3, {nombre:'Jose', edad:19}]

console.log(cosas[2])

//funciones
function saludo(){
    return 'hola que tal'
}

let saludo_b = () => {
    return 'hola buenas tardes'
}

//symbol
//bigint

let valor = 6
let valor_textual = String(valor) // "6"

let texto = "22"
let valor_numerico = Number(texto) // 22