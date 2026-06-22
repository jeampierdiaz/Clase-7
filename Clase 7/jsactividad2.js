const num= [7, 4, 9, 3, 8, 6, 5, 10, 2, 7];

//promedio
let suma = 0;
for(const elemento of num){
    suma += elemento;
}
let promedio = suma / num.length;
console.log("Promedio:", promedio);

//imprimir notas aprobadas
let aprobados = 0;
for(const elemento of num){
    if(elemento >= 6){
        console.log("Aprobado:", elemento);
        aprobados++;
    }
}  

console.log("Cantidad de aprobados:", aprobados);

//nota mas alta
let notamasalta = num[0];
for(const elemento of num){
    if(elemento > notamasalta){
        notamasalta = elemento;
    }
}
console.log("Nota mas alta:", notamasalta);

//cuantos alumnos aprobaron
let cantidadaprobados = 0;
for(const elemento of num){
    if(elemento >= 6){
        cantidadaprobados++;
    }
}