import "./style.css";
import { estado } from "./estado.js";
import {
  agregarTarea,
  toggleTarea,
  borrarTarea,
  borrarCompletadas,
} from "./tareas.js";
import { render } from "./dom.js";

const titulo = document.querySelector("h1");
titulo.classList.add("titulo");

// 1. Pintamos la vista inicial
render();

// 2. Reto 1 DOM (II): modo oscuro completo y atajo de teclado
const btnTema = document.querySelector("#btn-tema");

function actualizarTextoTema() {
  const oscuro = document.body.classList.contains("oscuro");
  btnTema.textContent = oscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
}

function cambiarTema() {
  document.body.classList.toggle("oscuro");
  actualizarTextoTema();
}

// Se pasa la función SIN paréntesis: la ejecuta el navegador al hacer clic
btnTema.addEventListener("click", cambiarTema);

// Escape vuelve siempre al modo claro (si ya estaba claro, no cambia nada)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.body.classList.remove("oscuro");
    actualizarTextoTema();
  }
});

// 3. Formulario para crear tareas (Reto 2 DOM (II): feedback y duplicados)
const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");
const errorForm = document.querySelector("#error-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const texto = input.value.trim();

  if (!texto) {
    errorForm.textContent = "Escribe una tarea antes de añadir.";
    input.focus();
    return;
  }

  const textoNormalizado = texto.toLowerCase();
  const yaExiste = estado.tareas.some(
    (tarea) => tarea.texto.trim().toLowerCase() === textoNormalizado
  );

  if (yaExiste) {
    errorForm.textContent = "Esa tarea ya está en la lista.";
    input.focus();
    return;
  }

  errorForm.textContent = "";
  estado.tareas = agregarTarea(estado.tareas, texto);
  input.value = "";
  input.focus();
  render();
});

// 4. Delegación de eventos sobre la lista para completar y borrar
const lista = document.querySelector("#lista");

lista.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;

  const li = boton.closest("li");
  const id = Number(li.dataset.id);
  const accion = boton.dataset.accion;

  if (accion === "toggle") {
    estado.tareas = toggleTarea(estado.tareas, id);
    render();
  } else if (accion === "borrar") {
    estado.tareas = borrarTarea(estado.tareas, id);
    render();
  }
});

// 5. Reto 3 DOM (II): botón «Borrar completadas»
const btnLimpiar = document.querySelector("#btn-limpiar");

btnLimpiar.addEventListener("click", () => {
  estado.tareas = borrarCompletadas(estado.tareas);
  render();
});
