// ==========================================================
// RETO 3 (DOM I · Parte 3): Tablón de notas — pintado
// ==========================================================
import {
  alumnos,
  ordenarPorNota,
  calcularMedia,
  contarAprobados,
  estaAprobado,
} from "./notas.js";

export function renderNotas() {
  const listaNotas = document.querySelector("#lista-notas");
  const resumenNotas = document.querySelector("#resumen-notas");

  listaNotas.replaceChildren();

  for (const alumno of ordenarPorNota(alumnos)) {
    const li = document.createElement("li");
    li.textContent = `${alumno.nombre} — ${alumno.nota}`;
    li.classList.add(estaAprobado(alumno) ? "aprobado" : "suspenso");
    listaNotas.append(li);
  }

  const media = calcularMedia(alumnos).toFixed(1);
  const aprobados = contarAprobados(alumnos);
  resumenNotas.textContent = `Media: ${media} · Aprobados: ${aprobados} de ${alumnos.length}`;
}
