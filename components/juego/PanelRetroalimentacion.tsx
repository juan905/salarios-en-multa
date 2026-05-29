"use client"

import { motion } from "framer-motion"
import { PuntuacionService } from "@/domain/servicios/PuntuacionService"
import type { Infraccion } from "@/state/types"

interface Props {
  puntos: number
  valorIngresado: number
  valorReal: number
  infraccion: Infraccion
}

const puntuacionService = new PuntuacionService()

export default function PanelRetroalimentacion({
  puntos,
  valorIngresado,
  valorReal,
  infraccion,
}: Props) {
  const esAcierto = puntos >= 60

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`w-full max-w-lg mx-auto rounded-xl border-2 p-6 ${
        esAcierto
          ? "bg-green-50 border-green-500"
          : "bg-red-50 border-red-500"
      }`}
    >
      <div className="text-center mb-4">
        <span className="text-4xl font-bold font-syne">{puntos}</span>
        <span className="text-lg text-gray-500 ml-1">pts</span>
        <p className="text-sm font-semibold mt-1">
          {puntuacionService.mensaje(puntos)}
        </p>
      </div>

      <div className="space-y-2 text-sm text-gray-700">
        <p>
          <span className="font-semibold">Tu respuesta:</span> {valorIngresado} SMDLV
        </p>
        <p>
          <span className="font-semibold">Valor real:</span> {valorReal} SMDLV
        </p>
        <p className="mt-3 leading-relaxed">{infraccion.explicacion}</p>
        <p className="text-xs text-gray-500 italic">{infraccion.norma}</p>
      </div>
    </motion.div>
  )
}
