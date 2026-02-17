/*
Se reemplazan ciclos tradicionales por métodos como filter() para expresar mejor la intención del código.

*/
const numeros = [1, 2, 3, 4, 5];
const pares = [];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        pares.push(numeros[i]);
    }
}

const numero= [1, 2, 3, 4, 5];
const par = numeros.filter(num => num % 2 === 0);