/*9. Funciones como callbacks
Crea una función operar(a, b, callback) que pueda recibir distintas funciones (sumar, restar, multiplicar) y ejecute la operación.
*/

function operar(a, b, callback){
    return callback(a, b)

}

function sumar(a, b){
    return a + b;   
}

function restar(a, b){
    return a -b;

}

function multiplicar(a, b){
    return a * b;
}

console.log("Suma:", operar(8, 3,sumar));
console.log("Restar:", operar(8, 3,restar));
console.log("Multiplicar:", operar(8, 3,multiplicar));