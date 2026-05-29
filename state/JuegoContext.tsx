"use client"

import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from "react"
import type { EstadoJuego, Accion } from "@/state/types"
import { crearReducer } from "@/state/juegoReducer"
import { PuntuacionService } from "@/domain/servicios/PuntuacionService"

const puntuacionService = new PuntuacionService()
const juegoReducer = crearReducer(puntuacionService)

const estadoInicial: EstadoJuego = {
  fase: "registro",
  jugadores: [],
  jugadorActivoIndex: 0,
  preguntas: [],
  preguntaActualIndex: 0,
  valorSlider: 15,
  respuestaConfirmada: false,
  puntosUltimaRespuesta: null,
}

const JuegoContext = createContext<{
  estado: EstadoJuego
  dispatch: Dispatch<Accion>
} | null>(null)

export function JuegoProvider({ children }: { children: ReactNode }) {
  const [estado, dispatch] = useReducer(juegoReducer, estadoInicial)

  return (
    <JuegoContext.Provider value={{ estado, dispatch }}>
      {children}
    </JuegoContext.Provider>
  )
}

export function useJuego() {
  const context = useContext(JuegoContext)
  if (!context) {
    throw new Error("useJuego debe usarse dentro de un JuegoProvider")
  }
  return context
}
