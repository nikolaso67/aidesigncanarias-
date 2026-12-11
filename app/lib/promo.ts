"use client";

import { useSyncExternalStore } from "react";

/**
 * Promo "Estrena web en enero". Una sola fuente de verdad: si cambia el regalo o
 * la fecha, se cambia aquí y se actualizan banner, precios y formulario.
 *
 * Se decide en el navegador, así que desaparece sola al terminar el día límite
 * sin volver a publicar. Para quitarla antes (p. ej. al cerrar las 5 plazas),
 * poner ACTIVA en false y publicar.
 */
export const PROMO = {
  ACTIVA: true,
  // Último día incluido (hora de Canarias aprox.: se compara con la fecha local del visitante)
  hasta: { anio: 2027, mes: 1, dia: 15 },
  hastaTexto: "15 de enero",
  plazas: 5,
  regalo: "la puesta a punto de tu ficha de Google y el primer mes de SEO local",
  regaloCorto: "Ficha de Google + 1.er mes de SEO local gratis",
  valorRegalo: "149 €",
  etiquetaFormulario: "Promo de enero",
} as const;

export function promoActiva(fecha: Date): boolean {
  if (!PROMO.ACTIVA) return false;
  const { anio, mes, dia } = PROMO.hasta;
  const fin = new Date(anio, mes - 1, dia, 23, 59, 59);
  return fecha.getTime() <= fin.getTime();
}

const sinSuscripcion = () => () => {};

/** false en el servidor y en la hidratación (el HTML coincide); después, según la fecha real. */
export function usePromo(): boolean {
  return useSyncExternalStore(
    sinSuscripcion,
    () => promoActiva(new Date()),
    () => false,
  );
}
