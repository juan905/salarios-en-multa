import type { Jugador } from "@/state/types"

interface Props {
  ganador: Jugador
}

export default function TarjetaGanador({ ganador }: Props) {
  const totalPreguntas = ganador.respuestas.length
  const respuestasConPuntos = ganador.respuestas.filter((r) => r.puntos > 0).length
  const porcentaje =
    totalPreguntas > 0
      ? Math.round((respuestasConPuntos / totalPreguntas) * 100)
      : 0

  const mensaje =
    porcentaje >= 90
      ? "¡Conocimiento vial excepcional!"
      : porcentaje >= 70
        ? "¡Muy buen desempeño!"
        : porcentaje >= 50
          ? "Sigue practicando, vas bien"
          : "Te recomendamos estudiar más el Código de Tránsito"

  return (
    <div className="w-full max-w-md mx-auto bg-gradient-to-b from-yellow-100 to-yellow-50 rounded-2xl p-8 text-center shadow-md border border-yellow-300">
      <span className="text-5xl">🥇</span>
      <h2 className="text-2xl font-bold font-syne text-cea-graphite mt-3">
        {ganador.nombre}
      </h2>
      <p className="text-5xl font-bold font-syne text-cea-magenta mt-2">
        {ganador.puntajeTotal}
        <span className="text-lg font-normal text-gray-500 ml-1">pts</span>
      </p>
      <p className="text-sm text-gray-600 mt-1">
        {porcentaje}% de aciertos
      </p>
      <p className="text-sm font-medium text-gray-700 mt-3">{mensaje}</p>
    </div>
  )
}
