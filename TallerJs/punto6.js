/*6. Array methods encadenados
Dado el arreglo:
let numeros = [3, 8, 12, 5, 20, 7];
Obtén el doble de los números mayores que 6 usando .filter() y .map() encadenados.
*/
let numeros = [3, 8, 12, 5, 20, 7];

numeros= numeros
.filter(numeros => numeros > 6)
.map(newNumeros => newNumeros*2)
console.log(numeros);