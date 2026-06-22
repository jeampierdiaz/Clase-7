const frutas = ["mandarina", "durazno", "banana", "manzana"];
//
/*
console.log(frutas[1]);     // durazno
console.log(frutas[3]);     // manzana
console.log(frutas[frutas.lenght - 1]);     //manzana
*/

console.log("***** Array completo *****");

for(let pos=0; pos<frutas.length; pos++){
    console.log(pos, ":", frutas[pos]);
}

console.log("\n***** Array completo for of *****");

for(const elemento of frutas ){
    console.log(elemento);
}

console.log("\n***** modificar elemento *****");

frutas[3] = "fritilla";
for(const elemento of frutas ){
    console.log(elemento);
}

console.log("\n***** agregar elemento *****");

frutas.push("mango");
for(const elemento of frutas ){
    console.log(elemento);
}

console.log("\n***** devuelve el ultimo elementoy lo elimina *****");

let ultimo = frutas.pop();
console.log(ultimo, "eliminado");
console.log("Array:");
for(const elemento of frutas ){
    console.log(elemento);
}

console.log("\n***** agregar elemento al inicio *****");

frutas.unshift("mango");
for(const elemento of frutas ){
    console.log(elemento);
}

console.log("\n***** devuelve el primero y lo elimina *****");

let primero = frutas.shift();
for(const elemento of frutas ){
    console.log(elemento);
}

console.log("\n***** eliminar una celda *****");

frutas.splice(2, 1);            //elimina indece, cant
for(const elemento of frutas ){
    console.log(elemento);
}

console.log("\n***** agregar una celda en una posicion *****");

frutas.splice(2, 0, "mango");    //pos, no borro, agrego
for(const elemento of frutas ){
    console.log(elemento);
}

console.log("\n***** convertir arreglo a string *****");

console.log(frutas.join(", "));

console.log("\n*****  *****");