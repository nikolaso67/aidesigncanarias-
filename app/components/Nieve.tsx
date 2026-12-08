"use client";

import type { CSSProperties } from "react";
import { useNavidad } from "../lib/navidad";

/**
 * Nieve violeta muy suave para el hero en Navidad. Solo CSS (transform/opacity),
 * sin JS por frame. No recibe clics y los lectores de pantalla la ignoran.
 * Con prefers-reduced-motion no se pinta (ver globals.css).
 *
 * Posiciones fijas y no aleatorias: la nieve cae igual en cada visita.
 */
const COPOS = [
  { x: 4, size: 6, dur: 14, delay: -2, drift: 18 },
  { x: 11, size: 4, dur: 18, delay: -9, drift: -14 },
  { x: 19, size: 8, dur: 16, delay: -5, drift: 22 },
  { x: 26, size: 5, dur: 20, delay: -14, drift: -10 },
  { x: 33, size: 3, dur: 15, delay: -1, drift: 12 },
  { x: 41, size: 7, dur: 19, delay: -11, drift: -20 },
  { x: 48, size: 4, dur: 17, delay: -6, drift: 16 },
  { x: 55, size: 6, dur: 21, delay: -16, drift: -12 },
  { x: 62, size: 3, dur: 14, delay: -8, drift: 10 },
  { x: 69, size: 8, dur: 18, delay: -3, drift: -18 },
  { x: 76, size: 5, dur: 16, delay: -12, drift: 14 },
  { x: 83, size: 4, dur: 20, delay: -7, drift: -16 },
  { x: 90, size: 7, dur: 15, delay: -10, drift: 20 },
  { x: 96, size: 3, dur: 19, delay: -4, drift: -8 },
  { x: 15, size: 3, dur: 22, delay: -18, drift: 8 },
  { x: 37, size: 5, dur: 23, delay: -20, drift: -6 },
  { x: 58, size: 4, dur: 22, delay: -13, drift: 12 },
  { x: 79, size: 6, dur: 24, delay: -21, drift: -14 },
];

export default function Nieve() {
  const navidad = useNavidad();
  if (!navidad) return null;

  return (
    <div className="nieve pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {COPOS.map((c, i) => (
        <span
          key={i}
          className="copo"
          style={
            {
              left: `${c.x}%`,
              width: c.size,
              height: c.size,
              animationDuration: `${c.dur}s`,
              animationDelay: `${c.delay}s`,
              "--drift": `${c.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
