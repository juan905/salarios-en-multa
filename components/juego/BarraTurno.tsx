import type { Jugador } from "@/state/types"

interface Props {
  jugadores: Jugador[]
  jugadorActivoIndex: number
  preguntaActual: number
  totalPreguntas: number
}

export default function BarraTurno({
  jugadores,
  jugadorActivoIndex,
  preguntaActual,
  totalPreguntas,
}: Props) {
  const progreso = totalPreguntas > 0 ? (preguntaActual / totalPreguntas) * 100 : 0

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-syne text-cea-magenta">
          {jugadores[jugadorActivoIndex]?.nombre ?? "—"}
        </h2>
        <span className="text-sm text-gray-500">
          {preguntaActual + 1} / {totalPreguntas}
        </span>
      </div>

      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-cea-magenta rounded-full transition-all duration-300"
          style={{ width: `${progreso}%` }}
        />
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1">
        {jugadores.map((j, i) => (
          <div
            key={j.id}
            className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              i === jugadorActivoIndex
                ? "bg-cea-magenta text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {j.nombre} · {j.puntajeTotal} pts
          </div>
        ))}
      </div>
    </div>
  )
}
