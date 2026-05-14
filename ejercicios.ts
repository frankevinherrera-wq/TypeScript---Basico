const mensaje = "Hola, este es un mensaje de TypeScript!";
console.log(mensaje);




console.log("Ejercicio 1");

//EJERCICIO 1

//1 no hay en el repositorio

//2
let categorias : string[] = ["Tecnología", "Música", "libros", "Medicina"];


//3
let precios : number[] = [19, 29, 39, 45];

//4
let nombre: "fran";
let edad: 30;
let activo: true;

//5

//let codigo: number  = "ABC-001"; // Type 'string' is not assignable to type 'number'.
//
console.log("Ejercicio 2");

//1
function calcularDescuento(precio: number, porcentaje: number): number{
    return precio * (1 - porcentaje / 100);
}
console.log(calcularDescuento(1000, 10)); 

//2
function mostrarProducto(nombre: string, precio: number): void{
    console.log(`"${nombre} - Bs. ${precio}"`);
}

mostrarProducto("Laptop Hp", 4500);

//3
function saludar(nombre: string, cargo?: string): string {
    return `Hola ${nombre}  ${cargo ?? ''}`;
}
console.log(saludar("Franco"));

//4
//console.log(calcularDescuento("mil", 10)); 
// Argument of type 'string' is not assignable to parameter of type 'number'.

//mostrarProducto(1000, "cuatro mil quinientos");
//Argument of type 'number' is not assignable to parameter of type 'string'.

//console.log(saludar(30, "Desarrollador"));
///Argument of type 'number' is not assignable to parameter of type 'string'.



console.log("Ejercicio 3");

//1
interface Producto {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    categoria: string;

}

//2 

const producto1: Producto = {
    id: 1,
    nombre: "Laptop HP",
    precio: 4500,
    stock: 12,
    categoria: "Tecnologia"
};

const producto2: Producto = {
    id: 2,
    nombre: "Libro de TypeScript",
    precio: 250,
    stock: 30,
    categoria: "Libros"
};

const producto3: Producto = {
    id: 3,
    nombre: "Auriculares",
    precio: 50,
    stock: 10,
    categoria: "Tecnologia"
};

//3

const inventario: Producto[] = [producto1, producto2, producto3];

//4

function buscarPorId(inventario: Producto[], id: number): Producto {
    return inventario.find(producto => producto.id === id) as Producto;
}

console.log(buscarPorId(inventario, 1));


//5
/* const paracetamol: Producto = {
    id: 4,
    nombre: "Paracetamol",
    stock: 100,
    categoria: "Medicina",
};  //ejercicios.ts:103:7 - error TS2741: Property 'precio' is missing in type '{ id: number; nombre: string; stock: number; categoria: string; }' but required in type 'Producto'.
*/




console.log("Ejercicio 4");
//1
interface Productos {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    categoria?: string;
    descripcion?: string;

};

//2

const producto4: Productos = {
    id: 4,
    nombre: "Celular Samsung",
    precio: 3000,
    stock: 20,
    categoria: "Tecnologia",
    descripcion: "Un celular de alta gama."
};

const producto5: Productos = {
    id: 5,
    nombre: "Computadora Dell",
    precio: 5000,
    stock: 15,
};

 //3
interface ResultadoBusqueda {
    producto: Productos | null;
    encontrado: boolean
};



const inventarios: Productos[] = [producto4, producto5];


//4
function buscarProducto(inventarios: Productos[], nombre: string): ResultadoBusqueda {
    const producto = inventarios.find(p => p.nombre === nombre) || null;
    return {
        producto, encontrado: producto !== null
    };
}

//5
console.log(buscarProducto(inventarios , "Celular Samsung"));
console.log(buscarProducto(inventarios , "Tablet"));



//ejercicio 5
console.log("Ejercicio 5");



//1
interface Producto3{
    id: number;
    nombre: string;
    precio: number;
    stock: number;      
    categoria?: string;
    descripcion?: string;
}

//2
const inventario3 : Producto3[] =[
    {
        id: 1,
        nombre: "Laptop ASUS",
        precio: 4500,  
        stock: 0,
        categoria: "Tecnologia",
        descripcion: "Una laptop de alta gama."
    },  
    {
        id: 2,
        nombre: "Libro de TypeScript",
        precio: 250,
        stock: 30,
        categoria: "Libros",
        descripcion: "Un libro sobre TypeScript."
    },
    {
        id: 3,
        nombre: "Libro de python",
        precio: 150,
        stock: 0,
        categoria: "Libros",
    },
    {
        id: 4,
        nombre: "televisor LG",
        precio: 4650,
        stock: 5,
        categoria: "tecnologia",
        descripcion: "televisor con netflix"
    },

    {
        id: 5,
        nombre: "xiaomi redmi note 11",
        precio: 1150,
        stock: 5,
    }


];

console.log(`inventario inicial: ${inventario3.length} productos`);

//3
function agregarProducto(inventario: Producto3[], nuevoProducto: Producto3){
    inventario.push(nuevoProducto);
} 

agregarProducto(inventario3, {
    id: 6,
    nombre: "paracetamol",
    precio: 5,
    stock: 10,
    categoria: "medicina",

});

console.log(`Despues de agregar: ${inventario3.length} productos`);

//4
function filtrarPorStock(inventario: Producto3[]): Producto3[] {
    const productostock: Producto3[] = [];
    for (const p of inventario){
        if (p.stock > 0){
            productostock.push(p);
        }
    }
    return productostock;
}

console.log(`con stock disponible:${filtrarPorStock(inventario3).length}`);


//5
function calcularValorTotal(inventario: Producto3[]): number {
    let total : number = 0;
    for (const p of inventario){
        total += p.precio * p.stock;
    };
    return total;
}
console.log(`valor total del inventario: Bs. ${calcularValorTotal(inventario3)}`);


//6



function BuscarPorNombre(inventario: Producto3[], nombre: string): Producto3 | null{
    
    for (const p of inventario){
        if (nombre === p.nombre){
             console.log(`Buscar ${nombre}`);
            return p;
        }
    }
    console.log(`Buscar ${nombre} - No encontrado`);
    return null;
}

console.log(`   Bs. ${BuscarPorNombre(inventario3, "Laptop ASUS")?.precio || null}`);
console.log(`  Bs. ${BuscarPorNombre(inventario3, "Tablet")?.precio || null}`);


//7
function productoMasCaro(inventario: Producto3[]): Producto3 | null{
    let pmascaro: Producto3 = inventario[0];
    if (inventario.length === 0){
        return null;
    }
    for (const p of inventario){
        if  (p.precio >= pmascaro.precio){
            pmascaro = p;
        }
    
    }
    return pmascaro;
}
console.log(`Producto mas caro: ${productoMasCaro(inventario3)?.nombre } - Bs. ${productoMasCaro(inventario3)?.precio}`);


//8

console.log(`----------------------------------------`)
function  actualizarStock(inventario: Producto3[], id: number, nuevoStock: number):  Producto3[] {
    for (const p of inventario){
        if (p.id === id){
            p.stock = nuevoStock;
            console.log(`Stock actualizado de id ${id}: ${p.nombre}: ${nuevoStock} unidades`);
            return inventario;
        }
    }
    console.log(`Producto con id ${id} no encontrado`);
    return inventario;
}
const idbuscado = 2;
const nuevoStock = 25;
console.log(`Antes de actualizar stock: ${inventario3[idbuscado-1].nombre} - Stock: ${inventario3[idbuscado-1].stock}`);
console.log(actualizarStock(inventario3, idbuscado, nuevoStock)[idbuscado-1]);
console.log(actualizarStock(inventario3, 10, 50));
