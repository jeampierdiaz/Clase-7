const num = [10, 22, 15, 11];
let aux;

console.log("Array original");
console.log(num.join(", "));

// descendente
for(let i = 0; i < num.length - 1; i++){
    for(let j = 0; j < num.length - 1 - i; j++){
        if(num[j] < num[j + 1]){
            aux = num[j];
            num[j] = num[j + 1];
            num[j + 1] = aux;
        }
    } 
}
console.log("Array ordenado ascendente");
console.log(num.join(", "));

// ascendente
for(let i = 0; i < num.length - 1; i++){
    for(let j = 0; j < num.length - 1 - i; j++){
        if(num[j] > num[j + 1]){
            aux = num[j];
            num[j] = num[j + 1];
            num[j + 1] = aux;
        }
    } 
}
console.log("Array ordenado ascendente");
console.log(num.join(", "));