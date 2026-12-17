const Inventario = [
    {Titulo: "Harry Potter y la piedra filosofal", 
        Autor: "J.K. Rowling", 
        Disponible: true},
    {Titulo: "El señor de los anillos", 
        Autor: "J.R.R. Tolkien", 
        Disponible: true},
    {Titulo: "1984", 
        Autor: "George Orwell", 
        Disponible: false},
    {Titulo: "Cien años de soledad", 
        Autor: "Gabriel García Márquez", 
        Disponible: true},
    {Titulo: "Don Quijote de la Mancha", 
        Autor: "Miguel de Cervantes", 
        Disponible: true},
    {Titulo: "El código Da Vinci", 
        Autor: "Dan Brown", 
        Disponible: true},
    {Titulo: "La sombra del viento", 
        Autor: "Carlos Ruiz Zafón", 
        Disponible: true},
    {Titulo: "Matar a un ruiseñor", 
        Autor: "Harper Lee", 
        Disponible: true},
    {Titulo: "El alquimista", 
        Autor: "Paulo Coelho", 
        Disponible: false},
    {Titulo: "Orgullo y prejuicio", 
        Autor: "Jane Austen", 
        Disponible: false},
    {Titulo: "El gran Gatsby", 
        Autor: "F. Scott Fitzgerald", 
        Disponible: false},
    {Titulo: "Crónica de una muerte anunciada", 
        Autor: "Gabriel García Márquez", 
        Disponible: true},
    {Titulo: "Harry Potter y la cámara secreta", 
        Autor: "J.K. Rowling", 
        Disponible: true},
];

NuevoLibro = {Titulo: "El principito", 
    Autor: "Antoine de Saint-Exupéry", 
    Disponible: true
};

Inventario.push(NuevoLibro);

const librosDisponibles = [...Inventario.filter(libro => libro.Disponible)];

console.log("Inventario de libros: ", Inventario);
console.log("Libros disponibles: ", librosDisponibles);

const {Titulo,Autor} = librosDisponibles[0];

console.log("La recomendacion de la semana es: ", Titulo, "de", Autor);
