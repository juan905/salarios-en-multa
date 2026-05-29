"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useJuego } from "@/state/JuegoContext"
import BarraTurno from "@/components/juego/BarraTurno"
import TarjetaPregunta from "@/components/juego/TarjetaPregunta"
import SliderMulta from "@/components/juego/SliderMulta"
import BotonConfirmar from "@/components/juego/BotonConfirmar"
import PanelRetroalimentacion from "@/components/juego/PanelRetroalimentacion"

export default function JuegoPage() {
  const { estado, dispatch } = useJuego()
  const router = useRouter()

  useEffect(() => {
    if (estado.jugadores.length === 0) router.push("/registro")
    if (estado.fase === "resultados") router.push("/resultados")
  }, [estado.fase, estado.jugadores.length, router])

  if (estado.jugadores.length === 0) return null

  const pregunta = estado.preguntas[estado.preguntaActualIndex]
  if (!pregunta) return null

  function confirmar() {
    dispatch({ type: "CONFIRMAR_RESPUESTA" })
  }

  function siguiente() {
    dispatch({ type: "SIGUIENTE_PREGUNTA" })
    if (estado.preguntaActualIndex + 1 >= estado.preguntas.length) {
      router.push("/resultados")
    }
  }

  return (
    <div className="flex-1 flex flex-col gap-6 px-4 py-8 max-w-2xl mx-auto w-full">
      <BarraTurno
        jugadores={estado.jugadores}
        jugadorActivoIndex={estado.jugadorActivoIndex}
        preguntaActual={estado.preguntaActualIndex}
        totalPreguntas={estado.preguntas.length}
      />

      <TarjetaPregunta
        infraccion={pregunta}
        numero={estado.preguntaActualIndex + 1}
        total={estado.preguntas.length}
      />

      <SliderMulta
        valor={estado.valorSlider}
        onChange={(v) => dispatch({ type: "CAMBIAR_SLIDER", valor: v })}
        deshabilitado={estado.respuestaConfirmada}
        valorReal={estado.respuestaConfirmada ? pregunta.valorSmdlv : undefined}
      />

      {!estado.respuestaConfirmada && (
        <BotonConfirmar
          deshabilitado={false}
          onClick={confirmar}
          label="Confirmar respuesta"
        />
      )}

      {estado.respuestaConfirmada && estado.puntosUltimaRespuesta !== null && (
        <>
          <PanelRetroalimentacion
            puntos={estado.puntosUltimaRespuesta}
            valorIngresado={estado.valorSlider}
            valorReal={pregunta.valorSmdlv}
            infraccion={pregunta}
          />
          <BotonConfirmar
            deshabilitado={false}
            onClick={siguiente}
            label="Siguiente pregunta"
          />
        </>
      )}
    </div>
  )
}
