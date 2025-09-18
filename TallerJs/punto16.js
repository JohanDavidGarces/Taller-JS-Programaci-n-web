/*
16. CRUD de tareas en memoria
Usando un arreglo, implementa funciones para crear, leer, actualizar y eliminar tareas.

*/

let tareas = [];

/* -------------------------------------------------------------
 Función para crear tareas
 ---------------------------------------------------------------
*/
function crearTarea(nombreTarea) {
    let id = tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) + 1 : 1;
    let nuevaTarea = {
        id: id,
        descripcion: nombreTarea,
        completada: false,
    };
    tareas.push(nuevaTarea);
    return nuevaTarea;
}
/* -------------------------------------------------------------
 Función para leer tareas
 ---------------------------------------------------------------
 */

function leerTareas() {
    return tareas;
    }

/* -------------------------------------------------------------
Función para actualizar tareas
 ---------------------------------------------------------------
*/
function actualizarTarea(id, datosActualizados) {
    let tareaIndex = tareas.findIndex(tarea => tarea.id === id);
    if (tareaIndex !== -1) {
        tareas[tareaIndex] = { ...tareas[tareaIndex], ...datosActualizados };
        return tareas[tareaIndex];
    }
    return null;
}


/* -------------------------------------------------------------
Función para eliminar tareas
 ---------------------------------------------------------------
*/
function eliminarTarea(id) {
    let tareaIndex = tareas.findIndex(tarea => tarea.id == id);
    if (tareaIndex !== -1) {
        tareas.splice(tareaIndex, 1);
        return true;
    }
    return false;
}



/* -------------------------------------------------------------
Simulación
 ---------------------------------------------------------------
*/
console.log("--- CREAR TAREAS ---");
let tarea1 = crearTarea("Tarea 1 Sobre algo que se me olvido");
crearTarea("Tarea Nueva 2 sobre algo que tal vez recuerde");


console.log("\n--- LEER TAREAS ---");
let todasLasTareas = leerTareas();
console.log(todasLasTareas);

console.log("\n--- ACTUALIZAR TAREA 1 ---");
let tareaActualizada = actualizarTarea(1, { completada: true });
console.log("Tarea actualizada:", tareaActualizada);

console.log("\n--- LEER TAREAS ---");
todasLasTareas = leerTareas();
console.log(todasLasTareas);

console.log("\n--- INTENTAR ACTUALIZAR TAREA INEXISTENTE ---");
let tareaNoEncontrada = actualizarTarea(99, { completada: true });
console.log("Resultado de la actualización:", tareaNoEncontrada);

console.log("\n--- LEER TAREAS ---");
todasLasTareas = leerTareas();
console.log(todasLasTareas);

console.log("\n--- ELIMINAR TAREA 2 ---");
let eliminadaConExito = eliminarTarea(2);
console.log("Tarea 2 eliminada con éxito? ", eliminadaConExito);

console.log("\n--- LEER TAREAS ---");
todasLasTareas = leerTareas();
console.log(todasLasTareas);


console.log("\n--- INTENTAR ELIMINAR TAREA INEXISTENTE ---");
let eliminadaSinExito = eliminarTarea(99);
console.log("Tarea 99 eliminada con éxito?", eliminadaSinExito);

console.log("\n--- LEER TAREAS ---");
todasLasTareas = leerTareas();
console.log(todasLasTareas);