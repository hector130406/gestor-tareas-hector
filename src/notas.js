// ==========================================================
// RETO 3 (DOM I · Parte 3): Tablón de notas — datos y funciones puras
// ==========================================================
export const alumnos = [
  { nombre: "Ana", nota: 7.5 },
  { nombre: "Luis", nota: 4.2 },
  { nombre: "Marta", nota: 9 },
  { nombre: "Pablo", nota: 5 },
  { nombre: "Sara", nota: 3.8 },
];

export const NOTA_APROBADO = 5;

export function estaAprobado(alumno) {
  return alumno.nota >= NOTA_APROBADO;
}

// Devuelve una copia ordenada de mayor a menor nota (no muta el original)
export function ordenarPorNota(alumnos) {
  return [...alumnos].sort((a, b) => b.nota - a.nota);
}

export function calcularMedia(alumnos) {
  if (alumnos.length === 0) return 0;
  const suma = alumnos.reduce((total, alumno) => total + alumno.nota, 0);
  return suma / alumnos.length;
}

export function contarAprobados(alumnos) {
  return alumnos.filter(estaAprobado).length;
}
