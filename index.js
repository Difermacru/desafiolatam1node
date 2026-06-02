
import { registrar, leer } from "./operaciones.js";
// El índice [2] siempre será la operación.
const operacion = process.argv[2];


// El índice [3] será el nombre del animal.
const nombre = process.argv[3];

// El índice [4] será la edad.
const edad = process.argv[4];

// El índice [5] será el tipo de animal.
const tipoAnimal = process.argv[5];

// El índice [6] será el color del animal.
const color = process.argv[6];

// El índice [7] será la enfermedad.
const enfermedad = process.argv[7];


// ==========================================
// SI EL USUARIO ESCRIBE "registrar"
// ==========================================

// ejecutamos la función registrar().
if (operacion === "registrar") {

  // Llamamos la función registrar()
  // y le enviamos todos los datos del animal.
  registrar(
    nombre,
    edad,
    tipoAnimal,
    color,
    enfermedad
  );
}


// ==========================================
// SI EL USUARIO ESCRIBE "leer"
// ==========================================

// ejecutamos la función leer().
if (operacion === "leer") {

  // Esta función mostrará todas las citas guardadas.
  leer();
}


// ==========================================
// SI EL USUARIO ESCRIBE ALGO INCORRECTO
// ==========================================
//SIE EL USUARIO ESCRIBE ALGO DIFERENTE A registrar O leer
if (
  operacion !== "registrar" &&
  operacion !== "leer"
) {

  // Mensaje de error
  console.log("Operación no reconocida.");

  // Ejemplo correcto para registrar
  console.log(
    "Usa: node index.js registrar <nombre> <edad> <tipo> <color> <enfermedad>"
  );

  // Ejemplo correcto para leer
  console.log(
    "Usa: node index.js leer"
  );
}