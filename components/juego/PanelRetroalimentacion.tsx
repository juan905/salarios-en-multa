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

function precioFormateado(precio: number): string {
  return "$" + precio.toLocaleString("es-CO")
}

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

        {infraccion.codigoReal && (
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-1.5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Detalles de la infracción
            </p>
            <p>
              <span className="font-semibold">Código:</span> {infraccion.codigoReal}
            </p>
            {infraccion.codigoDescripcion && (
              <p className="text-gray-600 text-xs">
                {infraccion.codigoDescripcion}
              </p>
            )}
            <div className="flex gap-4 flex-wrap">
              {infraccion.valorUvb !== undefined && (
                <p>
                  <span className="font-semibold">UVB:</span> {infraccion.valorUvb}
                </p>
              )}
              {infraccion.precioPesos !== undefined && (
                <p>
                  <span className="font-semibold">Multa:</span> {precioFormateado(infraccion.precioPesos)}
                </p>
              )}
              {infraccion.inmovilizacion !== undefined && (
                <p>
                  <span className="font-semibold">Inmovilización:</span>{" "}
                  <span className={infraccion.inmovilizacion ? "text-red-600" : "text-green-600"}>
                    {infraccion.inmovilizacion ? "Sí" : "No"}
                  </span>
                </p>
              )}
            </div>
          </div>
        )}

        <p className="mt-3 leading-relaxed">{infraccion.explicacion}</p>
        <p className="text-xs text-gray-500 italic">{infraccion.norma}</p>
      </div>
    </motion.div>
  )
}
