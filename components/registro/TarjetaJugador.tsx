"use client"

import type { Jugador } from "@/state/types"

interface Props {
  jugador: Jugador
  onEliminar: () => void
}

export default function TarjetaJugador({ jugador, onEliminar }: Props) {
  return (
    <div className="flex items-center gap-2 bg-cea-magenta/10 text-cea-magenta rounded-full px-4 py-1.5 text-sm font-medium animate-fade-in">
      <span>{jugador.nombre}</span>
      <button
        onClick={onEliminar}
        className="ml-1 w-5 h-5 flex items-center justify-center rounded-full hover:bg-cea-magenta/20 transition-colors"
        aria-label={`Eliminar ${jugador.nombre}`}
      >
        &times;
      </button>
    </div>
  )
}
