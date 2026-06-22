const num = [10, 22, 15, 11];

//ascendente
num. sort();
console.log(num.join(", "));

//descendente
num.sort((a, b) => b - a);
console.log(num.join(", "));