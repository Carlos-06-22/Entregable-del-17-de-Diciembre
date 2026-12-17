Entregable 
Ejercicio independiente aplicado - Instrucciones (Ticket JIRA-211 - Inventario de Biblioteca Web): 
El cliente necesita que inicies la estructura de datos para el módulo de biblioteca del sistema en la rama feature/inventario-libros.
1.	Crea un arreglo llamado inventarioLibros que contenga tres objetos. Cada objeto debe representar un libro con tres propiedades: titulo (String), autor (String) y disponible (Booleano).
2.	El sistema adquiere un nuevo libro. Utiliza un método de arreglo para insertar un nuevo objeto de libro al final del inventario.
3.	El sistema requiere mostrar a los estudiantes solo los libros que pueden llevarse. Utiliza el método filter para crear un nuevo arreglo llamado librosDisponibles que contenga solo los libros donde disponible sea true.
4.	Elige el primer libro del arreglo librosDisponibles y utiliza Desestructuración para extraer su titulo y autor. Imprime en consola un mensaje de recomendación usando esas variables.

Criterios de logro esperados:
•	Sintaxis correcta de llaves y corchetes (anidación de objetos dentro de un arreglo).
•	Uso inmutable del método filter almacenando su retorno en la constante librosDisponibles.
•	Desestructuración aplicada correctamente sin arrojar undefined.
•	Integración mediante PR en GitHub sin errores de linting.

Respuesta Preguntas

Que es manipulación del dom

R=/Utilizar una API codigo en JavaScript para modificar partes de una pagina web en tiempo real sin necesidad de recargar la pagina.

Que metodos se usan para capturar los datos en el DOM

R=/• 1. Seleccionar el elemento: Usa getElementById() para IDs únicos o querySelector() / querySelectorAll() para cualquier selector CSS.
• 2. Extraer el dato:
	• Formularios: .value para textos/selects, .checked para casillas, o new FormData(form) para todo el formulario junto.
	• Texto o HTML: .textContent para texto plano o .innerHTML para etiquetas internas.
	• Atributos: .getAttribute() o .dataset para atributos data-*.
• 3. Escuchar cambios: Usa addEventListener() (con eventos como input, change o submit) para capturar los datos justo cuando el usuario interactúa.

Como insertar datos en con el DOM

R=/• Solo texto (textContent): Reemplaza el contenido de una etiqueta por texto plano de forma rápida y segura.
• Etiquetas HTML (insertAdjacentHTML): Agrega código HTML directamente dentro de un elemento sin borrar lo que ya existía.
• Nuevos elementos (createElement + appendChild): Crea una etiqueta desde cero en memoria, le asigna el dato y la inserta al final (ideal para listas o datos dinámicos).

