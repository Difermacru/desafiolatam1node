import { readFile, writeFile } from "node:fs/promises";

// ==========================================
// FUNCIÓN PARA LEER LAS CITAS
// ==========================================

// Creamos una función async porque vamos a usar await.
// Esta función intentará leer el archivo "citas.json" y devolver las citas guardadas.
const readCitas = async () => {

  // try intenta ejecutar el código.
  // catch captura errores si algo falla.
  try {

    // readFile lee el contenido del archivo.
    // "utf-8" convierte el archivo a texto legible.
    const contenido = await readFile(
      "citas.json",
      "utf-8"
    );

    // El archivo contiene texto JSON. y JSON.parse transforma ese texto en un arreglo de JavaScript.
    return JSON.parse(contenido);

  } catch (error) {

    // Si ocurre un error: probablemente el archivo no existe
    // Entonces creamos automáticamente un archivo vacío con un arreglo [].
    await writeFile(
      "citas.json",
      JSON.stringify([])
    );

    // Retornamos un arreglo vacío.
    return [];
  }
};


// ==========================================
// FUNCIÓN PARA GUARDAR CITAS
// ==========================================
// Esta función recibe un arreglo de citas y lo guarda dentro de citas.json
const writeCitas = async (citas) => {

  // writeFile sobrescribe el archivo.
  await writeFile(

    // Nombre del archivo
    "citas.json",

    // Convertimos el arreglo a texto JSON
    // null, 2 agrega espacios y ordena el JSON para que sea más fácil de leer.
    JSON.stringify(citas, null, 2)
  );
};


// ==========================================
// FUNCIÓN PARA REGISTRAR UNA NUEVA CITA
// ==========================================
// Esta función recibe los datos del animal.
const registrar = async (nombre,edad,
  tipoAnimal,
  color,
  enfermedad
) => {

  // Primero leemos las citas ya guardadas.
  const citas = await readCitas();

  // Creamos un objeto con la nueva cita.
  const nuevaCita = {
    nombre,
    edad,
    tipoAnimal,
    color,
    enfermedad,
  };

  // push agrega un elemento al arreglo.
  citas.push(nuevaCita);

  // Guardamos nuevamente el arreglo actualizado.
  await writeCitas(citas);

  // Mostramos mensaje de éxito.
  console.log("Cita registrada correctamente");
};


// ==========================================
// FUNCIÓN PARA LEER Y MOSTRAR CITAS
// ==========================================
// Esta función muestra todas las citas guardadas.
const leer = async () => {

  // Leemos las citas del archivo.
  const citas = await readCitas();

  // Verificamos si el arreglo está vacío.
  if (citas.length === 0) {

    // Si no hay citas, mostramos mensaje.
    console.log("No hay citas registradas");

    // return termina la función aquí.
    return;
  }

  // Si hay citas, las mostramos en consola.
  console.log(citas);
};


// ==========================================
// EXPORTAMOS LAS FUNCIONES
// ==========================================
export {
  registrar,
  leer
};