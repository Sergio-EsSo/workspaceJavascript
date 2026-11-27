let datos = ['Pepe', 'Angel', 'Antonio', 'Daniel', 'Marta']
console.log(datos[1])
console.log(datos[datos.length-1])

console.log(datos.at(1))
console.log(datos.at(-1))

datos.push('Miguel')

for(let profe of datos){
    console.log(profe)
}

datos.forEach(function trabaja(prof){console.log(prof)})

function trabaja(profe){
    console.log(profe)
}

console.log('-------')

let valores = [4,6,2,-4,6,7,2]
console.log(valores.filter(esPositivo))

function esPositivo(num){
    return num >= 0
}

console.log('-------')

let nombres = ['Juan', 'Maria', 'Luz', 'Pio', 'Marisa', 'Marisol', 'Eduardo Jose', 'Zacarias']
console.log(nombres.filter(moreThan4Char))

function moreThan4Char(nombre){
    return nombre.length > 4
}