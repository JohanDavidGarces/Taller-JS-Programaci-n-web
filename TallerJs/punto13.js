/*13. JSON en práctica
Crea un objeto, conviértelo a JSON con JSON.stringify, guárdalo en localStorage y luego recupéralo con JSON.parse.
 */
const administrador={
    id: 1, 
    nombre: "Valeria", 
    edad: 22,
    activo: true
};
const administradorJSON = JSON.stringify(administrador);
console.log("Formato JSON: ", administradorJSON);

localStorage.setItem("administrador", administradorJSON );

const administrador2 = JSON.parse(localStorage.getItem("administrador"));
console.log("administrador recuperado: ", administrador2);