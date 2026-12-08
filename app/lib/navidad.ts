"use client";

import { useSyncExternalStore } from "react";

/**
 * Temporada navideña: del 1 de diciembre al 6 de enero (Reyes), ambos incluidos.
 * Se decide en el navegador y no al compilar, así que el toque navideño se
 * enciende y se apaga solo, sin tener que volver a publicar la web.
 */
export function esNavidad(fecha: Date): boolean {
  const mes = fecha.getMonth(); // 0 = enero, 11 = diciembre
  const dia = fecha.getDate();
  return mes === 11 || (mes === 0 && dia <= 6);
}

// La fecha no "cambia" durante una visita a efectos prácticos: no hay nada a lo que suscribirse.
const sinSuscripcion = () => () => {};

/**
 * false en el servidor y durante la hidratación (así el HTML coincide);
 * después, según la fecha real del visitante.
 */
export function useNavidad(): boolean {
  return useSyncExternalStore(
    sinSuscripcion,
    () => esNavidad(new Date()),
    () => false,
  );
}
