import "./style.css";
import { render } from "./dom.js";
import { renderNotas } from "./dom-notas.js";

const titulo = document.querySelector("h1");
titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

render();
renderNotas();

// ==========================================================
// RETO 1 (DOM I · Parte 3): Predice antes de ejecutar
// ==========================================================
/*
const lista = document.querySelector("#lista");

const vivos = document.getElementsByClassName("prueba");
const foto = document.querySelectorAll(".prueba");
console.log("A:", vivos.length, foto.length);

const li = document.createElement("li");
li.className = "prueba";
li.textContent = "<b>Nueva</b>";
lista.append(li);
console.log("B:", vivos.length, foto.length);

const h1 = document.querySelector("h1");
h1.innerHTML = "<em>Gestor</em>";
console.log("C:", h1.textContent, h1.children.length);

console.log("D:", document.getElementById("#lista"));
*/

/*
  PREDICCIÓN (escrita antes de ejecutar):
  A: 0 0
  B: 1 0
  C: Gestor 1
  D: null

  Texto que mostrará en pantalla el li nuevo: <b>Nueva</b>
  (se ve literalmente con las etiquetas, en texto normal, NO en negrita)

  RESULTADO AL EJECUTAR: coincide con la predicción en las 4 líneas.

  EXPLICACIÓN DE CADA LÍNEA:
  - A: todavía no hay ningún elemento con la clase "prueba", así que
    la HTMLCollection (vivos) y la NodeList (foto) tienen longitud 0.
  - B: getElementsByClassName devuelve una HTMLCollection VIVA: al
    añadir el li.prueba se actualiza sola y pasa a 1. querySelectorAll
    devuelve una NodeList ESTÁTICA (foto del momento en que se pidió),
    así que sigue en 0.
  - C: innerHTML interpreta el marcado, así que el h1 pasa a tener un
    hijo <em>. textContent devuelve solo el texto ("Gestor") y
    children.length cuenta los elementos hijos: 1 (el <em>).
  - D: getElementById recibe el id SIN "#". Con "#lista" busca un
    elemento cuyo id sea literalmente "#lista", no existe -> null.
  - El li muestra "<b>Nueva</b>" tal cual porque textContent trata el
    contenido como texto plano y no interpreta etiquetas (por eso es
    seguro frente a XSS).
*/
