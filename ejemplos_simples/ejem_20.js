const datos = ['Antonio', 20]

const nombre = datos[0]
const edad = datos[1]

console.log(nombre+", "+edad+" años")

const [nombre2, edad2] = datos
console.log(nombre2+" "+edad2)

const numeros = [3, 5, 7, 6, 5, 4]
const [primero, segundo, ...resto] = numeros

console.log(primero) // 3
console.log(segundo) // 5
console.log(resto) // 7, 6, 5, 4

function suma(...numeros){ // operador res ...
    let total = 0
    for(let num of numeros){
        total += num
    }
    return total
}
console.log(suma(2, 3, 5, 2))

const sumaDeclarativa = (...numeros) => numeros.reduce((total, num) => total+num, 0)
console.log(sumaDeclarativa(2,3,5,2))