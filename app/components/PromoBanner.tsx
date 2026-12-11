"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { PROMO, usePromo } from "../lib/promo";

const CLAVE_CERRADO = "promo-enero-cerrado";

function leerCerrado(): boolean {
  try {
    return window.localStorage.getItem(CLAVE_CERRADO) === "1";
  } catch {
    return false;
  }
}

/**
 * Franja de la promo de enero encima del menú, en todas las páginas que usan el
 * navbar. Quien la cierra no la vuelve a ver en ese navegador (comodidad, no
 * dato importante: si el almacenamiento falla, simplemente vuelve a salir).
 */
export default function PromoBanner() {
  const activa = usePromo();
  const pathname = usePathname();
  const [cerrado, setCerrado] = useState(false);

  if (!activa || cerrado || (typeof window !== "undefined" && leerCerrado())) return null;

  const href = pathname === "/" ? "#precios" : "/#precios";

  const cerrar = () => {
    setCerrado(true);
    try {
      window.localStorage.setItem(CLAVE_CERRADO, "1");
    } catch {
      // Sin almacenamiento (modo privado, bloqueado): se cierra solo para esta visita
    }
  };

  return (
    <div className="relative bg-accent text-white">
      <div className="max-w-7xl mx-auto px-10 py-2 text-center text-[13px] leading-snug sm:text-sm">
        <a href={href} className="hover:underline underline-offset-4" data-cursor>
          <span aria-hidden>🎁 </span>
          <strong className="font-semibold">Estrena web en enero:</strong>{" "}
          <span className="hidden sm:inline">te regalamos {PROMO.regalo}. </span>
          <span className="sm:hidden">{PROMO.regaloCorto}. </span>
          Solo {PROMO.plazas} negocios, hasta el {PROMO.hastaTexto}.{" "}
          <span className="font-semibold whitespace-nowrap">Ver promo →</span>
        </a>
      </div>
      <button
        type="button"
        onClick={cerrar}
        aria-label="Cerrar aviso de la promoción"
        className="absolute right-2 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
        data-cursor
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}
