//for-in
const persona = {nombre: "Paco", edad: "48", ciudad: "Albacete"};

for(const key in persona){
    console.log(`${key}: ${persona[key]}`);
}

//for-of
const frutas = ['manzana', 'pera', 'cereza', 'naranja'];

for(const fruta of frutas){
    console.log(fruta);
}

for(const letra of 'Hola'){
    console.log(letra);
}

for(const [key, value] of Object.entries(persona)){
    console.log(key, value);
}

for(const value of Object.values(persona)){
    console.log(value);
}

console.log("===============");

const productos = [
  {nombre: 'Camiseta', precio: 20},
  {nombre: 'Pantalón', precio: 30},
  {nombre: 'Zapatos', precio: 50}
]

function sumarPrecios(productos) {
  // Escribe tu código aquí
  let total = 0
  
  for(const producto of productos){
    total += producto.precio
  }
  return total;
}

console.log(sumarPrecios(productos));

for (let i = 0; i < 6; i++) {
  if (i % 2 === 0) {
    break;
  }
  console.log(i);
}

const n1 = ['Pepe', 'Manolo']

function contiene(nombres, nombreABuscar){

  for(let nomb of nombres){
    return nomb.toLowerCase() === nombreABuscar.toLowerCase()
  }
}

console.log(contiene(n1, 'PePe'));
console.log(contiene(n1, 'Felipe'));

function dividir(n1, n2){
  try{
    let res= n1/n2;
    if(n2===0){
      return "No se puede dividir por cero";
    }
    else{
      return res;
    }
  } catch{
    console.log("Error: "+error.message)
  }
}

console.log(dividir(4,2));
console.log(dividir(1,0));

const Jason = {
  "nombre": "Juan",
  "edad": 30,
  "casado": true,
  "hijos": ["Ana", "Pedro"],
  "direccion": {
    "calle": "Calle Falsa 123",
    "ciudad": "Madrid"
  }
}

console.log(JSON.stringify(Jason))

let Fermin = JSON.stringify(Jason)
console.log(JSON.parse(Fermin))

const persona1 = {nombre: 'Juan', edad: 25, ciudad: 'Madrid'};

function crearMensaje({ nombre, edad, ciudad }) {
    return `Hola, me llamo ${nombre}, tengo ${edad} años y vivo en ${ciudad}.`
}

console.log(crearMensaje(persona1));

function createGreeting(nombre, edad){
  return `Hola, ${nombre}. Tienes ${edad} años.`
}

console.log(createGreeting("Carlos", 28));

/*
const objeto = {
  nombre: "Lucía",
  saludar: function() {
    setTimeout(() => {
      console.log(`Hola, ${this.nombre}`);
    }, 1000);
  }
};

objeto.saludar();
*/
const sumar = (a, b) => a + b;
console.log(sumar(5, 10));

const cuadrado = x => x*x;
console.log(cuadrado(2));

const multiplyByTwo = x => x*2;
const getLength = cadena => cadena.length;

console.log(multiplyByTwo(4));
console.log(getLength("JavaScript"))

console.log(5==="5")