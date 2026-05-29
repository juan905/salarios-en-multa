"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useJuego } from "@/state/JuegoContext"
import TarjetaGanador from "@/components/resultados/TarjetaGanador"
import TablaRanking from "@/components/resultados/TablaRanking"

export default function ResultadosPage() {
  const { estado, dispatch } = useJuego()
  const router = useRouter()

  useEffect(() => {
    if (estado.fase !== "resultados") router.push("/registro")
  }, [estado.fase, router])

  if (estado.fase !== "resultados") return null

  const ganador = [...estado.jugadores].sort(
    (a, b) => b.puntajeTotal - a.puntajeTotal
  )[0]

  function reiniciar() {
    dispatch({ type: "REINICIAR_JUEGO" })
    router.push("/registro")
  }

  return (
    <div className="flex-1 flex flex-col items-center gap-8 px-4 py-12">
      <h1 className="text-3xl font-bold font-syne text-cea-magenta">
        Resultados finales
      </h1>

      {ganador && <TarjetaGanador ganador={ganador} />}

      <TablaRanking jugadores={estado.jugadores} />

      <button
        onClick={reiniciar}
        className="w-full max-w-md py-3 bg-cea-amber text-cea-graphite font-bold text-lg rounded-xl hover:opacity-90 transition-opacity"
      >
        Jugar de nuevo
      </button>
    </div>
  )
}
