function contarFrecuencia(palabras){
    const mapa = new Map();

    for(const palabra of palabras){
        mapa.set(palabra, (mapa.get(palabra)|| 0)+1);
    }
    return mapa;
}

console.log(contarFrecuencia(["manzana", "pera", "manzana", "platano"]));


function contar(array){
    let total = new Set();
    for(let k of array){
        total.add(k)
    }

    // return [...total];
    return Array.from(total);
}

console.log(contar([1,1,1,2,3,4,4,5]));

function procesar(callback, num1, num2) {
    return "El resultado es: "+callback(num1, num2);
}

function suma(a,b) {
  return a+b;
}
function resta(a,b) {
  return a-b;
}

console.log(procesar(suma,3,2))
console.log(procesar(resta,3,2))

let c = { nombre: 'Angel' };
let d = c;
c.nombre = 'Paula';
console.log(c.nombre);
console.log(d.nombre);

let objeto1 = { nombre: 'Juan' };
let objeto2 = objeto1;
objeto2.nombre = 'Ana';
console.log(objeto1.nombre);

let persona = { nombre: "Juan" }

function modificador(obj) {
    obj.nombre = "Pedro"
}

modificador(persona);
console.log(persona);
let coche = {
  marca: 'Toyota',
  mostrarMarca: function() {
    console.log(this.marca);
  }
};
coche.mostrarMarca();

function Producto(precio, dto=0){
    this.precio = precio;
    this.dto = dto;
}

function calcularPrecioDescuento(ob){
    return this.precio - (this.precio*this.dto/100);
}

const producto = new Producto(100,20);
console.log(producto.calcularPrecioDescuento());