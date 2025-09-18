/*3. Operador ternario anidado
Crea una función que reciba un número y devuelva:
•	"Negativo" si es menor que 0.
•	"Cero" si es igual a 0.
•	"Positivo" si es mayor que 0.*/

function clasificar (numero){
    return numero<0 ? "Negativo" : numero==0 ? "Cero": "Positivo"
}
let numero = 18
console.log(clasificar(numero));




