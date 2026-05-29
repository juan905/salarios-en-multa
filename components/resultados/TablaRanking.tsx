"use client"

import { motion } from "framer-motion"
import type { Jugador } from "@/state/types"

interface Props {
  jugadores: Jugador[]
}

const medallas = ["🥇", "🥈", "🥉"]

export default function TablaRanking({ jugadores }: Props) {
  const ordenados = [...jugadores].sort(
    (a, b) => b.puntajeTotal - a.puntajeTotal
  )

  return (
    <div className="w-full max-w-lg mx-auto">
      {ordenados.map((j, i) => {
        const perfectas = j.respuestas.filter((r) => r.puntos === 100).length

        return (
          <motion.div
            key={j.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            className={`flex items-center gap-3 px-4 py-3 border-b border-gray-100 last:border-0 ${
              i === 0 ? "bg-yellow-50" : ""
            }`}
          >
            <span className="w-8 text-center text-lg">
              {i < 3 ? medallas[i] : `#${i + 1}`}
            </span>
            <span className="flex-1 font-medium">{j.nombre}</span>
            <div className="text-right">
              <span className="font-bold font-syne text-lg">
                {j.puntajeTotal}
              </span>
              <span className="text-xs text-gray-500 ml-1">pts</span>
            </div>
            <span className="text-xs text-gray-400 w-16 text-right">
              {perfectas} perfectas
            </span>
          </motion.div>
        )
      })}
    </div>
  )
}
