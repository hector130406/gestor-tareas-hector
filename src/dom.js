// ==========================================================
// RETO 2 (DOM I · Parte 3): Depura un render() roto
// Versión corregida. Encima de cada arreglo:
//   (a) qué se veía en pantalla / consola
//   (b) qué línea lo provocaba y por qué
// ==========================================================
import { estado } from "./estado.js";
import { contarPendientes } from "./tareas.js";

export function render() {
  // ERROR 1
  // (a) La lista no se pintaba y en consola salía:
  //     "Uncaught TypeError: Cannot read properties of null (reading 'replaceChildren')".
  // (b) const lista = document.getElementById("#lista");
  //     getElementById recibe el id SIN "#". Con "#lista" busca un id que no
  //     existe, devuelve null y al llamar a lista.replaceChildren() revienta.
  const lista = document.getElementById("lista");
  const resumen = document.querySelector("#resumen");

  // ERROR 2
  // (a) Solo aparecía la última tarea de la lista.
  // (b) lista.replaceChildren() estaba DENTRO del for: en cada vuelta se
  //     vaciaba la lista y se borraba lo pintado en la vuelta anterior.
  //     Hay que vaciarla una sola vez, antes del bucle.
  lista.replaceChildren();

  for (const tarea of estado.tareas) {
    const li = document.createElement("li");
    li.textContent = tarea.texto;

    // ERROR 3
    // (a) Todas las tareas salían tachadas (y el resumen decía 0 pendientes).
    // (b) if (tarea.completada = true) usa "=" (asignación) en vez de
    //     comparar: pone completada a true en TODAS las tareas (mutando el
    //     estado) y la condición siempre vale true.
    if (tarea.completada) {
      li.classList.add("completada");
    }
    lista.append(li);
  }

  // ERROR 4
  // (a) El resumen mostraba el código de la función:
  //     "Tienes function contarPendientes(tareas) { ... } tareas pendientes".
  // (b) `${contarPendientes}` interpola la función sin llamarla. Hay que
  //     ejecutarla pasándole el array: contarPendientes(estado.tareas).
  resumen.textContent = `Tienes ${contarPendientes(estado.tareas)} tareas pendientes`;
}
