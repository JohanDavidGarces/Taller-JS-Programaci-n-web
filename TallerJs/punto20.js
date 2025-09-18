/*
20. Mini proyecto integrador
Crea una simulación de carrito de compras con:
•	Arreglo de productos { id, nombre, precio }.
•	Función agregarAlCarrito(id) que añada productos.
•	Función mostrarCarrito() que liste productos y calcule el total.
•	Validar que no se repitan productos en el carrito.
*/

let productos = [

    {
        id: 1,
        nombre: "Banano",
        valor: 10
    },
    {
        id: 2,
        nombre: "BananoPack",
        valor: 100
    },
    {
        id: 3,
        nombre: "Revista",
        valor: 1
    },
    {
        id: 4,
        nombre: "Sombrero",
        valor: 176
    },
    {
        id: 5,
        nombre: "Arco",
        valor: 156
    },
    {
        id: 6,
        nombre: "Flecha",
        valor: 10
    }

];

let Carrito=[]

/* -------------------------------------------------------------
Función para agregar al carro
 ---------------------------------------------------------------
*/

function agregarAlCarrito(id) {
    let m;
    if (Carrito.find(n => n.id == id) == undefined){
        let producto = productos.find(n => n.id == id);
        producto == undefined ? m = "No se encontró el indice": m =`${producto.nombre} encontrado y agregado al carrito`
        producto == undefined? 0:  Carrito.push(producto); 
    }
    else{
        m = `${productos.find(n => n.id == id).nombre} ya existe`    
    }
    console.log(m)
}

/* -------------------------------------------------------------
Función para mostrar al carro
 ---------------------------------------------------------------
*/
function mostrarCarrito() {
    const suma = Carrito.reduce((acc, num) => acc + num.valor, 0);
    let m = `Total = ${suma}`
    console.log("Carrito: ")
    console.log(Carrito)
    console.log(m)
}


agregarAlCarrito(1);
agregarAlCarrito(2); 
agregarAlCarrito(4); 

mostrarCarrito();

agregarAlCarrito(1); 
mostrarCarrito();

agregarAlCarrito(10); 
mostrarCarrito();

agregarAlCarrito(3);
agregarAlCarrito(5);

agregarAlCarrito(3);

agregarAlCarrito(-8);

mostrarCarrito();