import { v4 as uuidv4 } from "uuid"
import type { EstadoJuego, Accion, Jugador, RespuestaJugador } from "@/state/types"
import type { IPuntuacionStrategy } from "@/domain/interfaces"
import { PreguntasService } from "@/domain/servicios/PreguntasService"

export function crearReducer(puntuacion: IPuntuacionStrategy) {
  return function juegoReducer(state: EstadoJuego, action: Accion): EstadoJuego {
    switch (action.type) {
      case "AGREGAR_JUGADOR": {
        const nombre = action.nombre.trim()
        if (!nombre) return state
        const existe = state.jugadores.some(
          (j) => j.nombre.toLowerCase() === nombre.toLowerCase()
        )
        if (existe) return state

        const nuevoJugador: Jugador = {
          id: uuidv4(),
          nombre,
          puntajeTotal: 0,
          respuestas: [],
        }
        return { ...state, jugadores: [...state.jugadores, nuevoJugador] }
      }

      case "ELIMINAR_JUGADOR": {
        return {
          ...state,
          jugadores: state.jugadores.filter((j) => j.id !== action.id),
        }
      }

      case "INICIAR_JUEGO": {
        const preguntas = new PreguntasService().obtenerMezcladas()
        return {
          ...state,
          fase: "jugando",
          preguntas,
          preguntaActualIndex: 0,
          jugadorActivoIndex: 0,
          valorSlider: 15,
          respuestaConfirmada: false,
          puntosUltimaRespuesta: null,
        }
      }

      case "CAMBIAR_SLIDER": {
        return { ...state, valorSlider: action.valor }
      }

      case "CONFIRMAR_RESPUESTA": {
        const pregunta = state.preguntas[state.preguntaActualIndex]
        if (!pregunta) return state
        const puntos = puntuacion.calcular(state.valorSlider, pregunta.valorSmdlv)

        const respuesta: RespuestaJugador = {
          infraccionId: pregunta.id,
          valorIngresado: state.valorSlider,
          valorReal: pregunta.valorSmdlv,
          puntos,
        }

        const jugadores = [...state.jugadores]
        const jugador = { ...jugadores[state.jugadorActivoIndex] }
        jugador.respuestas = [...jugador.respuestas, respuesta]
        jugador.puntajeTotal += puntos
        jugadores[state.jugadorActivoIndex] = jugador

        return {
          ...state,
          jugadores,
          respuestaConfirmada: true,
          puntosUltimaRespuesta: puntos,
          fase: "retroalimentacion",
        }
      }

      case "SIGUIENTE_PREGUNTA": {
        const esUltima = state.preguntaActualIndex + 1 >= state.preguntas.length
        if (esUltima) {
          return { ...state, fase: "resultados" }
        }
        return {
          ...state,
          fase: "jugando",
          preguntaActualIndex: state.preguntaActualIndex + 1,
          jugadorActivoIndex:
            (state.jugadorActivoIndex + 1) % state.jugadores.length,
          valorSlider: 15,
          respuestaConfirmada: false,
          puntosUltimaRespuesta: null,
        }
      }

      case "REINICIAR_JUEGO": {
        return {
          fase: "registro",
          jugadores: [],
          jugadorActivoIndex: 0,
          preguntas: [],
          preguntaActualIndex: 0,
          valorSlider: 15,
          respuestaConfirmada: false,
          puntosUltimaRespuesta: null,
        }
      }

      default:
        return state
    }
  }
}
