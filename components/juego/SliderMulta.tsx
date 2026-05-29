"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"

interface Props {
  valor: number
  onChange: (v: number) => void
  deshabilitado: boolean
  valorReal?: number
}

function colorTrack(valor: number): string {
  if (valor <= 9) return "bg-red-500"
  if (valor <= 20) return "bg-yellow-400"
  return "bg-green-500"
}

export default function SliderMulta({ valor, onChange, deshabilitado, valorReal }: Props) {
  const porcentaje = ((valor - 1) / 29) * 100
  const trackColor = useMemo(() => colorTrack(valor), [valor])

  const valorAnimado = deshabilitado && valorReal !== undefined ? valorReal : valor

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-3">
      <motion.span
        key={valorAnimado}
        initial={deshabilitado ? { scale: 1.3 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100, duration: deshabilitado ? 0.8 : 0.2 }}
        className="text-5xl font-bold font-syne tabular-nums"
      >
        {valorAnimado}
        <span className="text-lg font-normal text-gray-500 ml-1">SMDLV</span>
      </motion.span>

      <div className="relative w-full">
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-colors ${trackColor}`}
            style={{ width: `${porcentaje}%` }}
          />
        </div>

        {deshabilitado && valorReal !== undefined && (
          <div
            className="absolute top-0 w-0.5 h-4 bg-black -translate-y-1/4"
            style={{ left: `${((valorReal - 1) / 29) * 100}%` }}
          />
        )}

        <input
          type="range"
          min={1}
          max={30}
          step={1}
          value={valor}
          onChange={(e) => onChange(Number(e.target.value))}
          disabled={deshabilitado}
          className="absolute inset-0 w-full opacity-0 cursor-pointer disabled:cursor-default"
        />
      </div>

      <div className="flex justify-between w-full text-xs text-gray-500">
        <span>1 SMDLV</span>
        <span>30 SMDLV</span>
      </div>
    </div>
  )
}
