// Paradigma imperativo ------ (como tiene que hacer las cosas)
// Funciones de orden superior
// Dado un array de numeros quedarnos solo con los positivos

const numeros = [2, -5, -1, 4, 0, -6];

//programacion imperativa
/*for(let numero of numeros){
    if(numero > 0){
        console.log(numero)
    }
}*/

// Paradigma declarativa ------ (que)
// map, foreach, filter, some ,reduce, find...

const resultado = numeros.filter((num) => num >= 0)
console.log(resultado)

/*function esPositivo(num){ // funcion pura
    if(num >= 0) return true;
    else return false;
}*/

//mostrar pares
const valores = [3, 5, 21, 6, 9, 8]

const pares = valores.filter((num) => num%2===0)
console.log(pares)

//mostrar el cuadrado de los siguiente numeros
const enteros = [2, 6, 1]

const cuadrados = enteros.map((num) => num*num)
console.log(cuadrados)

/*function eleva2(num){
    return num*num
}*/

//mostrar los nombres en mayusculas
const nombres = ["antonio", "pepe", "daniel"]

const capitalizados = nombres.map((nom) => nom.toUpperCase())
console.log(capitalizados)

/*function mayus(nom){
    return nom.toUpperCase()
}*/

//mostrar positivos duplicados (x2)
const datos = [6, -2, 7, -7, 5]

const duplicados = datos.filter((num) => num >= 0).map((num) => num*2)
console.log(duplicados)

//mostrar cada hobby entre las etiquetas <li> </li>
const hobbies = ["cantar", "comer", "dormir"]

const hobbiesHtml = hobbies.map((hob) => `<li>${hob}</li>`)
console.log(hobbiesHtml)

//sumatorio de numeros
const nums = [2, 5, 1, 2]

const suma = nums.reduce((num1, num2) => num1+num2)
console.log(suma)

//

const user = ['Antono', 'Pepe', 'Daniel']
user.forEach(guardarBD)

const guardarBD = (user) => (console.log(`Se guardó el usuario ${user} en la bd`))

const numer2 = [1, 7, 4, 2, 3]

const numEncontrado = numer2.find(num => num > 2)
console.log(numEncontrado)

const numOrdenado = num2.sort((a,b) => b-a)
console.log(numOrdenado)

const subconjunto = numer2.slice(1, 3+1) //posicion 1 -> 3 posiciones mas
console.log(subconjunto)

const subcon2 = numer2.splice(1, 0, 'a', 'b') // entre 1 y 0 añadir a y b
console.log(subcon2)

const index = nombres.indexOf(7)
console.log(index)

const union = nombres.join(';')
console.log(union)

const notas = ["suspenso", "aprobado", "suspenso"]
for(let key of notas.keys()){
    console.log(key)
}
for(let valor of notas.values()){
    console.log(valor)
}
for(let [key, valor] of notas.entries()){
    console.log(key+" "+valor)
}

const arrayF =[1, 2, [3, 4]]
const aplanar = arrayF.flat()
console.log(aplanar)