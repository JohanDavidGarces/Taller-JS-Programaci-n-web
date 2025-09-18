/*5. Spread y Rest operator
•	Usa spread para clonar y extender un objeto de configuración.
•	Usa rest para crear una función que reciba números infinitos y devuelva su promedio.*/

// Spread (...) nos permite expandir los elemntos de un array o lista
let viaje = {
    maleta: "Negra",
    pasaporte: true,
    idioma: "Frances"
};

let confirmacionPasajero={
    ...viaje,
    idioma:"en",
    dolares: false,
    euros: true
}
console.log("Viaje", viaje);
console.log("Confirmación de pasajero", confirmacionPasajero);

// rest
function numeroInfinito(...numeros){
    let suma = 0;
    numeros.forEach(function(a){
        suma +=a; 
    });
    return suma / numeros.length;
}
console.log(numeroInfinito(1,3,2,4))
console.log(numeroInfinito(1,3,2,4, 5, 6, 7))
console.log(numeroInfinito(1,3,2,4, 5, 6, 7, 8, 9, 10, 11))

