export interface Infraccion {
  id: number
  descripcion: string
  categoria: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I'
  valorSmdlv: number
  valorUvb?: number
  inmovilizacion?: boolean
  precioPesos?: number
  codigoReal?: string
  codigoDescripcion?: string
  norma: string
  explicacion: string
}

export interface RespuestaJugador {
  infraccionId: number
  valorIngresado: number
  valorReal: number
  puntos: number
}

export interface Jugador {
  id: string
  nombre: string
  puntajeTotal: number
  respuestas: RespuestaJugador[]
}

export type FaseJuego = 'registro' | 'jugando' | 'retroalimentacion' | 'resultados'

export interface EstadoJuego {
  fase: FaseJuego
  jugadores: Jugador[]
  jugadorActivoIndex: number
  preguntas: Infraccion[]
  preguntaActualIndex: number
  valorSlider: number
  respuestaConfirmada: boolean
  puntosUltimaRespuesta: number | null
}

export type Accion =
  | { type: 'AGREGAR_JUGADOR'; nombre: string }
  | { type: 'ELIMINAR_JUGADOR'; id: string }
  | { type: 'INICIAR_JUEGO' }
  | { type: 'CAMBIAR_SLIDER'; valor: number }
  | { type: 'CONFIRMAR_RESPUESTA' }
  | { type: 'SIGUIENTE_PREGUNTA' }
  | { type: 'REINICIAR_JUEGO' }
