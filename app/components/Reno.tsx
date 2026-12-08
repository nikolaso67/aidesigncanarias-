"use client";

import { useNavidad } from "../lib/navidad";

/**
 * Reno violeta (nariz roja) tirando de un trineo, que cruza volando la parte
 * alta del hero en Navidad dejando una estela de destellos. Cruza, desaparece y vuelve cada ~26 s.
 * Solo CSS (transform/opacity); no recibe clics y los lectores de pantalla lo
 * ignoran. Con prefers-reduced-motion no se pinta (ver globals.css).
 */
export default function Reno() {
  const navidad = useNavidad();
  if (!navidad) return null;

  return (
    <div className="reno-vuelo pointer-events-none absolute inset-x-0 top-[11%] h-24 lg:top-[9%]" aria-hidden>
      <div className="reno-cruza absolute left-0 top-0">
        <div className="reno-flota relative">
          {/* Estela: detrás del trineo (a su izquierda, porque vuelan hacia la derecha) */}
          <span className="reno-chispa" style={{ left: -14, top: "62%", animationDelay: "0s" }} />
          <span className="reno-chispa" style={{ left: -34, top: "72%", animationDelay: "0.25s" }} />
          <span className="reno-chispa" style={{ left: -54, top: "58%", animationDelay: "0.5s" }} />
          <span className="reno-chispa" style={{ left: -76, top: "70%", animationDelay: "0.75s" }} />

          <svg viewBox="-106 -10 226 80" className="w-[172px] lg:w-[226px] h-auto text-accent drop-shadow-[0_10px_18px_rgba(91,77,255,0.35)]">
            {/* Riendas doradas: del trineo al pecho del reno (van debajo del cuerpo) */}
            <path d="M-40 37 Q16 50 74 33" fill="none" stroke="#f3c969" strokeWidth="1.6" strokeLinecap="round" />
            {/* Trineo: patín con la punta enroscada, dos soportes y la caja */}
            <path
              d="M-100 58 L-40 58 C-30 58 -26 50 -32 45"
              fill="none"
              stroke="#f3c969"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path d="M-88 52 L-88 58 M-54 52 L-54 58" stroke="#f3c969" strokeWidth="2.6" strokeLinecap="round" />
            {/* Saco de regalos asomando por detrás */}
            <ellipse cx="-80" cy="24" rx="12" ry="11" fill="#f3c969" />
            <path d="M-84 14 Q-80 9 -76 14" fill="none" stroke="#d9a93f" strokeWidth="2" strokeLinecap="round" />
            <path
              d="M-98 20 C-97 30 -94 34 -88 34 L-58 34 L-40 31 C-36 38 -38 48 -46 52 L-92 52 C-99 52 -102 44 -102 34 Z"
              fill="currentColor"
            />
            <path d="M-92 44 L-50 44" stroke="#f3c969" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
            {/* Cornamenta */}
            <path
              d="M92 10 C90 2 86 -3 81 -5 M88 3 L83 1 M95 10 C97 2 101 -2 106 -4 M99 3 L103 -1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Patas en pose de vuelo: las de delante estiradas hacia delante, las de detrás hacia atrás */}
            <path
              d="M72 43 L90 50 M67 45 L83 55 M45 44 L27 52 M40 42 L21 46"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            {/* Cuerpo, cuello y cabeza */}
            <ellipse cx="57" cy="35" rx="26" ry="11.5" fill="currentColor" />
            <path d="M74 29 L89 12 L99 17 L82 38 Z" fill="currentColor" />
            <ellipse cx="96" cy="16" rx="9.5" ry="6.5" fill="currentColor" />
            <ellipse cx="103" cy="18.5" rx="5" ry="3.6" fill="currentColor" />
            {/* Oreja y cola */}
            <ellipse cx="89" cy="9.5" rx="4" ry="2" transform="rotate(-30 89 9.5)" fill="currentColor" />
            <ellipse cx="31" cy="31" rx="4.5" ry="3" fill="currentColor" />
            {/* Ojo y nariz roja */}
            <circle cx="97.5" cy="14" r="1.2" fill="#fff" />
            <circle cx="108" cy="18" r="3" fill="#ff4d6d" />
            <circle cx="108.8" cy="17.2" r="0.9" fill="#ffd0d8" />
          </svg>
        </div>
      </div>
    </div>
  );
}
